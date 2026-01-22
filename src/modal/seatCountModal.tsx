import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ArrowRight, CircleMinus, CirclePlus, PersonStanding, Undo2 } from 'lucide-react-native';

interface SeatCountModalProps {
  visible: boolean;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

const SeatCountModal: React.FC<SeatCountModalProps> = ({
  visible,
  value,
  min = 1,
  max = 10,
  onChange,
  onConfirm,
  onCancel,
}) => {
  return (
    <Modal transparent visible={visible}>
      <View>
        <View style={styles.container}>
          <Text style={styles.title}>Select number of seats</Text>

          <View style={styles.counter}>
            <TouchableOpacity
              accessibilityLabel="Decrease seat count"
              accessibilityRole="button"
              disabled={value <= min}
              onPress={() => onChange(Math.max(min, value - 1))}
            >
              <CircleMinus strokeWidth={1.75} size={30} color={'#ffffff'}/>
            </TouchableOpacity>

            <Text
              accessibilityLabel={`Selected seats ${value}`}
              style={styles.count}
            >
              {value}
            </Text>

            <TouchableOpacity
              accessibilityLabel="Increase seat count"
              accessibilityRole="button"
              disabled={value >= max}
              onPress={() => onChange(Math.min(max, value + 1))}
            >
              <CirclePlus strokeWidth={1.75} size={30} color={'#ffffff'}/>
            </TouchableOpacity>
          </View>
          <View style={styles.actions}>
            <TouchableOpacity onPress={onCancel}>
              <Undo2 size={40} color="#ffffff" />
            </TouchableOpacity>

            <TouchableOpacity onPress={onConfirm} >
              <ArrowRight size={40} color="#ffffff" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
    
    container:{
        height:250,
        width:250,
        justifyContent:'center',
        alignItems:'center',
        borderRadius:15,
        backgroundColor:'#001937ff',
        padding:10,
        margin:'auto',
        marginVertical:250,
        shadowColor: '#000000ff',
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 100,
        },
    title:{
        fontSize:20,
        fontWeight:'bold',
        color:'#ffffff'
    },
    counter:{
      flexDirection:'row',
      justifyContent:'space-between',
      alignItems:'center',
      width:150,
      marginTop:10  
    },
    count:{
        fontSize:55,
        fontWeight:'bold',
        color:'#00b3ffff'
    },
    actions:{
        flexDirection:'row',
        width:200,
        justifyContent:'space-between',
        marginTop:20
    },
    actionButtonText:{
        color:'white',
        fontWeight:'bold',
        fontSize:16
    },
    cancelAction:{
        width:80,
        padding:5,
        borderColor:'red',
        borderWidth:2,
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center'
    },
    confirmAction:{
        width:80,
        padding:5,
        borderColor:'green',
        borderWidth:2,
        borderRadius:10,
        justifyContent:'center',
        alignItems:'center'
    }
}
)

export default SeatCountModal;
