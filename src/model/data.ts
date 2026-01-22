import { ImageSourcePropType } from "react-native"

export type MovieProperties = {
    id : string,
    name : string,
    language : string,
    genre : string,
    certification : string,
    synopsis : string,
    duration_minutes : number,
    imdb_rating : number,
    cast : string[],
    director : string,
    producer : string[],
    music : string,
    poster : ImageSourcePropType,
    cover : ImageSourcePropType,
    trailer : string,
}

export type SeatProperties = {
    row : string[],
    column : number,
    total_seats : number,
    price : number
}

export type ShowProperties = {
    id : string,
    screen : number,
    movie : string,
    total_seats : number,
    premium_seats : SeatProperties,
    normal_seats : SeatProperties,
    time : string,
    status : string,
}

export type CinemaProperties = {
    id : string,
    name : string,
    location : string,
    screen_count : number,
    shows : ShowProperties[]
}

export type ShowListData = {
    movies : MovieProperties[],
    upcoming : MovieProperties[],
    cinemas : CinemaProperties[]
}

export const ShowList:ShowListData = {
    movies: [
        {
            id: 'm001',
            name: 'Sarvam Maya',
            language: 'Malayalam',
            genre: 'Horror/Fantasy',
            certification: 'CBFC: U',
            synopsis: "The story follows Prabhendu Namboothiri, an aspiring guitarist and atheist who distances himself from his affluent Namboothiri family to pursue music. Circumstances force his return home, where he and his cousin begin using his knowledge of the Vedas and rituals to make money. During an exorcism, he encounters the ghost of a young woman named Maya, who is unable to remember her past. What starts as a baffling supernatural encounter evolves into a profound journey that tests his faith and forces him to confront his inner conflicts and suppressed desires. ",
            duration_minutes: 146,
            imdb_rating: 8.4,
            cast : ['Nivin Pauly','Priety Mukundan','Riya Shibu','Amrita Rao', 'Aju Varghese', 'Madhu Warrier', 'Raghunath Paleri', 'Janardhanan','Vineeth','Althaf Salim','Alphonse Puthren'],
            director : 'Akhil Sathyan',
            producer : ['Ajay Kumar','Rajeev Menon'],
            music : 'Justin Prabhakaran',
            poster : require('../../Images/posters/sarvam-maya.jpg'),
            cover : require('../../Images/cover/sarvam-maya-jpg.jpeg'),
            trailer : 'https://youtu.be/eSgJ8PfSUSk?si=fP_DasmdmqNvpvcS'
        },
        
        {
            id: 'm002',
            name: 'Bha. Bha. Ba.',
            language: 'Malayalam',
            genre: 'Action/Comedy',
            certification: 'CBFC: UA 13+',
            synopsis: "Three interconnected lives unfold, with one being a successful conman who continuously deceives others without facing consequences.",
            duration_minutes: 153,
            imdb_rating: 4.2,
            cast : ['Dileep','Mohanlal','Vineeth Sreenivasan','Dhyan Sreenivasan','Baiju Santhosh','Saranya Ponvannan'],
            director : 'Dhananjay Shankar',
            producer : ['Gokulam Gopalan', 'Krishnamoorthy'],
            music : 'Shaan Rahman & Gopi Sundar',
            poster : require('../../Images/posters/images.jpg'),
            cover : require('../../Images/cover/download.webp'),
            trailer : 'https://youtu.be/S1FGXOamA5I?si=d9IdtStYimAdYCrE'
        },
        {
            id: 'm003',
            name: 'Avatar: Fire and Ash',
            language: 'English',
            genre: 'Action/Fantasy',
            certification: 'CBFC: U/A',
            synopsis: "Centers on the Sully family's grief after their son's death and their conflict with a new, aggressive Na'vi tribe called the Ash People, led by the ruthless Varang. ",
            duration_minutes: 197,
            imdb_rating: 7.1,
            cast : ['Sam Worthington','Zoe Saldaña','Sigourney Weaver','Stephen Lang','Kate Winslet','Oona Chaplin','Cliff Curtis','Britain Dalton','Jack Champion','Trinity Bliss'],
            director : 'James Cameron',
            producer : ['James Cameron','Jon Landau'],
            music : 'Simon Franglen. ',
            poster : require('../../Images/posters/avatar-fire-and-ash-fan-poster-v0-ui6arpdp36mf1.webp'),
            cover : require('../../Images/cover/thumb-1920-1398872.jpg'),
            trailer : 'https://youtu.be/nb_fFj_0rq8?si=wOy6kO29i-8kLBIn'
        },
        {
            id: 'm004',
            name: 'Eko',
            language: 'Malayalam',
            genre: 'Mystery/Drama',
            certification: 'CBFC: U/A 16+',
            synopsis: "A mystery thriller about an elderly woman and her caretaker who live in isolation, but their quiet life is disrupted by the legacy of the woman's fugitive husband, an infamous dog breeder named Kuriyachan",
            duration_minutes: 125,
            imdb_rating: 8.4,
            cast : ['Sandeep Pradeep','Saurabh Sachdeva','Sim Zhi Fei','Vineeth','Binu Pappu','Narain','Ashokan'],
            director : 'Dinjith Ayyathan',
            producer : ['MRK Jhayaram'],
            music : 'Mujeeb Majeed',
            poster : require('../../Images/posters/Eko_movie_poster.jpg'),
            cover : require('../../Images/cover/ekomain-1764815878.jpg'),
            trailer : 'https://youtu.be/8yAanFW2FsY?si=S-dL5HbrgNAk1s05'
        },

        {
            id: 'm005',
            name: 'Kalamkaval',
            language: 'Malayalam',
            genre: 'Crime/Thriller',
            certification: 'CBFC: U/A 16+',
            synopsis: "A routine Kerala Police inquiry in the quiet village of Kottayikonam takes an unexpected turn when a trail of seemingly minor clues unravels into a string of disturbing cases. The investigation soon reveals some unsolved mysteries that have lingered many cases.",
            duration_minutes: 139,
            imdb_rating: 9,
            cast : ['Mammootty','Vinayakan','Azees Nedumangad','Rajisha Vijayan','Gibin Gopinath','Malavika Menon','Shruti Ramachandran','Biju Pappan'],
            director : 'Jithin K Jose',
            producer : ['Mammootty'],
            music : 'Mujeeb Majeed',
            poster : require('../../Images/posters/kalamkaval-new-poster-v0-74irihi7zkjf1.webp'),
            cover: require('../../Images/cover/Kalamkaval.webp'),
            trailer : 'https://youtu.be/LvUnF8oApaM?si=gAT59SsbMWLhj0x6'
        },

        {
            id: 'm006',
            name: 'Vilayath Buddha',
            language: 'Telugu',
            genre: 'Thriller/Action',
            certification: 'CBFC: U/A',
            synopsis: "A central conflict revolves around the two men trying to claim ownership of a sandalwood tree planted by the former.",
            duration_minutes: 176,
            imdb_rating: 5.4,
            cast : ['Prithviraj Sukumaran','Shammi Thilakan','Priyamvada Krishnan','Rajashree','Anu Mohan','Teejay Arunasalam'],
            director : 'Jayan Nambiar',
            producer : ['Raghu Subhash','Sandip Senan','Anish M Thomas'],
            music : 'Jakes Bejoy',
            poster : require('../../Images/posters/Vilayath_Buddha.jpg'),
            cover : require('../../Images/cover/vilayath.jpg'),
            trailer : 'https://youtu.be/DL133d4bdGM?si=U6DsVXTBwSNdlS3C'
        },

        {
            id: 'm007',
            name: 'Rachel',
            language: 'Malayalam',
            genre: 'Crime/Drama/Thriller',
            certification: 'CBFC: U/A',
            synopsis: "The story follows Rachel, the daughter of a butcher, as she seeks vengeance after suffering a personal loss. Her journey forces her to confront societal judgments and her own resilience.",
            duration_minutes: 128,
            imdb_rating: 5.2,
            cast : ['Honey Rose','Baburaj','Roshan Basheer','Chandu Salimkumar','Radhika Radhakrishnan','Jaffar Idukki','Vineeth Thattil','Joji Dinesh Prabhakar'],
            director : 'Anandini Bala',
            producer : ['Abrid Shine', 'Badusha NM','Shinoy Mathew'],
            music : 'Ishaan Chhabra',
            poster : require('../../Images/posters/Rachel.jpg'),
            cover : require('../../Images/cover/rachel_2024124.jpg'),
            trailer : 'https://youtu.be/V96yKmDiIdE?si=jkD_p8Hvb26u8DTm'
        },

        {
            id: 'm008',
            name: 'Akhanda 2: Thaandavam',
            language: 'Telugu',
            genre: 'Action',
            certification: 'CBFC: U/A',
            synopsis: "Akhanda battling a tantric foe while exploring themes of spirituality, children's innocence, the natural world, and community progress. ",
            duration_minutes: 166,
            imdb_rating: 6.8,
            cast : ['Nandamuri Balakrishna','Samyuktha Menon','Aadhi Pinisetty','Kabir Duhan Singh','Poorna Harshaali Malhotra'],
            director : 'Boyapati Srinu',
            producer : ['Ram Achanta','Gopi Achanta'],
            music : 'Thaman S',
            poster : require('../../Images/posters/Akhanda_2.jpg'),
            cover : require('../../Images/cover/akhanda.webp'),
            trailer : 'https://youtu.be/GJefvs947qE?si=eYZbq_WXtLgQVTGS'
        },
        

    ],

    upcoming : [
        {
            id: 'um010',
            name: 'Jana Nayagan',
            language: 'Tamil',
            genre: 'Politics,Action/Thriller',
            certification: 'CBFC: U/A',
            synopsis: "The film is a political action entertainer which is partially based on the Telugu film Bhagavanth Kesari. Vijay reportedly plays a former police officer who later turns into a politician.",
            duration_minutes: 174,
            imdb_rating: 6.8,
            cast : ['Vijay','Pooja Hegde','Mamitha Baiju','Bobby Deol'],
            director : 'H. Vinod',
            producer : ['Venkat K. Narayana','Jagadish Palanisamy','Lohith N. K.'],
            music : 'Anirudh Ravichandher',
            poster : require('../../Images/posters/jananayagan.jpg'),
            cover : require('../../Images/cover/jananayagan.jpg'),
            trailer : 'https://youtu.be/MKUDHKf_pkg?si=eoBLwyvTWtu7bgyw'
        },

        {
            id: 'um011',
            name: 'The Raja Saab',
            language: 'Telugu',
            genre: 'Horror/Romance',
            certification: 'CBFC: U/A',
            synopsis: "The film is a horror-romance, though a detailed synopsis is not yet available.",
            duration_minutes: 122,
            imdb_rating: 6.0,
            cast : ['Prabhas','Malavika Mohanan','Nidhhi Agerwal','Riddhi Kumar','Sanjay Dutt','Boman Irani'],
            director : 'Maruthi Dasari',
            producer : ['TG Vishwa Prasad'],
            music : 'Thaman S',
            poster : require('../../Images/posters/RajaSaab.jpg'),
            cover : require('../../Images/cover/raajasaab.jpg'),
            trailer : 'https://youtu.be/i-8w5yDwukA?si=UBcDQQvBugwiR_pS'
        },

        {
            id: 'um012',
            name: 'Aadu 3',
            language: 'Malayalam',
            genre: 'Comedy/Fantasy',
            certification: 'CBFC: U/A',
            synopsis: "The series originated from the first film, which developed a cult following, leading to Aadu 2 and now Aadu 3. ",
            duration_minutes: 168,
            imdb_rating: 8.2,
            cast : ['Jayasurya','Vinayagan','Vijay Babu','Sunny Wayne','Saiju Kurupp','Dharmajan Bolgaati','Bijukuttan'],
            director : 'Midhun Manuel Thomas',
            producer : ['Vijay Babu'],
            music : 'Shaan Rahman',
            poster : require('../../Images/posters/aadu3.jpg'),
            cover : require('../../Images/cover/aadu3.jpg'),
            trailer : 'https://youtu.be/4fiZ52yj4b4?si=tx5GoE6yr3lAzYK7'
        },

        {
            id: 'um013',
            name: 'Drishyam 3',
            language: 'Malayalam',
            genre: 'Thriller/Drama',
            certification: 'CBFC: U/A',
            synopsis: "While the specific plot for the third movie is being kept under wraps, it will likely involve new challenges and unexpected twists as Georgekutty and his family continue to protect their secret.",
            duration_minutes: 152,
            imdb_rating: 8.6,
            cast : ['Mohanlal','Meena','Asha Sarath','Siddique','Esther Anil','Ansiba Hassan','Murali Gopi'],
            director : 'Jeethu Joseph',
            producer : ['Antony Perumbavoor'],
            music : 'Anil Johnson',
            poster : require('../../Images/posters/drisyam3.jpg'),
            cover : require('../../Images/cover/drisyam3.webp'),
            trailer : 'https://youtu.be/GGtFpZAa9PE?si=uOGLISOOX1KFtto7'
        },

        {
            id: 'um014',
            name: 'Parasakthi',
            language: 'Tamil',
            genre: 'Period/Drama',
            certification: 'CBFC: U/A',
            synopsis: "The plot centers on two brothers with conflicting ideologies and a love story, intertwined with the socio-political struggles of the era, aiming to capture the spirit of the original's relevance. ",
            duration_minutes: 154,
            imdb_rating: 8.2,
            cast : ['Sivakarthikeyan','Ravi Mohan','Atharvaa Murali','Sreeleela','Rana Daggubati','Guru Somasundaram'],
            director : 'Sudha Kongara',
            producer : ['Aakash Baskaran'],
            music : 'G. V. Prakash Kumar',
            poster : require('../../Images/posters/parasakthi.jpg'),
            cover : require('../../Images/cover/parasakthi.jpg'),
            trailer : 'https://youtu.be/GGtFpZAa9PE?si=uOGLISOOX1KFtto7'
        },
    ],

    cinemas :[
        {
            id : 'c001',
            name : 'Paradise Cinemas',
            location : 'Kazhakootam',
            screen_count : 1,
            shows : [
                {
                    id : 's001_1',
                    screen : 1,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 150
                    },
                    time : '10:00',
                    status: 'pending'
                },
                {
                    id : 's001_2',
                    screen : 1,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 150
                    },
                    time : '12:30',
                    status: 'pending'
                },
                {
                    id : 's001_3',
                    screen : 1,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 150
                    },
                    time : '15:00',
                    status: 'pending'
                },
                {
                    id : 's001_4',
                    screen : 1,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 150
                    },
                    time : '18:00',
                    status: 'pending'
                },
                {
                    id : 's001_5',
                    screen : 1,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 150
                    },
                    time : '20:30',
                    status: 'pending'
                }
            ]
        },

        {
            id : 'c002',
            name : 'Star Theatre',
            location : 'Varkala',
            screen_count : 1,
            shows : [
                {
                    id : 's002_1',
                    screen : 1,
                    movie : 'm001',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 180
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 140
                    },
                    time : '10:30',
                    status: 'pending'
                },
                {
                    id : 's002_2',
                    screen : 1,
                    movie : 'm001',
                    total_seats : 240,
                     premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 180
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 140
                    },
                    time : '13:00',
                    status: 'pending'
                },
                {
                    id : 's002_3',
                    screen : 1,
                    movie : 'm001',
                    total_seats : 240,
                     premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 180
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 140
                    },
                    time : '15:30',
                    status: 'pending'
                },
                {
                    id : 's002_4',
                    screen : 1,
                    movie : 'm001',
                    total_seats : 240,
                     premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 180
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 140
                    },
                    time : '18:30',
                    status: 'pending'
                },
                {
                    id : 's002_5',
                    screen : 1,
                    movie : 'm001',
                    total_seats : 240,
                     premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 32,
                        price : 180
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 208,
                        price : 140
                    },
                    time : '21:00',
                    status: 'pending'
                }
            ]
        },

        {
            id : 'c003',
            name : 'Rohini Cineplex',
            location : 'Kochi',
            screen_count : 3,
            shows : [
                {
                    id : 's00301_1',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 300,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '10:30',
                    status: 'pending'
                },
                {
                    id : 's00301_2',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 330,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '13:00',
                    status: 'pending'
                },
                {
                    id : 's00301_3',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 330,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '15:30',
                    status: 'pending'
                },
                 {
                    id : 's00301_4',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 330,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '18:00',
                    status: 'pending'
                },
                 {
                    id : 's00301_5',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 330,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '20:30',
                    status: 'pending'
                },
                 {
                    id : 's00301_6',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 330,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '23:00',
                    status: 'pending'
                },
                 {
                    id : 's00302_1',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 60,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 240,
                        price : 150
                    },
                    time : '10:00',
                    status: 'pending'
                },
                 {
                    id : 's00302_2',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 60,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 240,
                        price : 150
                    },
                    time : '12:30',
                    status: 'pending'
                },
               {
                    id : 's00302_3',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 60,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 240,
                        price : 150
                    },
                    time : '15:00',
                    status: 'pending'
                },
                {
                    id : 's00302_4',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 60,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 240,
                        price : 150
                    },
                    time : '17:30',
                    status: 'pending'
                },
                {
                    id : 's00302_5',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 60,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 240,
                        price : 150
                    },
                    time : '20:00',
                    status: 'pending'
                },
                {
                    id : 's00302_6',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 16,
                        total_seats : 60,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 16,
                        total_seats : 240,
                        price : 150
                    },
                    time : '22:30',
                    status: 'pending'
                },
                {
                    id : 's00303_1',
                    screen : 3,
                    movie : 'm004',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '11:30',
                    status: 'pending'
                },
                {
                    id : 's00303_2',
                    screen : 3,
                    movie : 'm004',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '14:30',
                    status: 'pending'
                },
                {
                    id : 's00303_3',
                    screen : 3,
                    movie : 'm004',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '17:30',
                    status: 'pending'
                },
                {
                    id : 's00303_4',
                    screen : 3,
                    movie : 'm005',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '20:30',
                    status: 'pending'
                }
            ]
        },

        {
            id : 'c004',
            name : 'Ashok Theatre',
            location : 'Paravur',
            screen_count : 2,
            shows : [
                {
                    id : 's00401_1',
                    screen : 1,
                    movie : 'm005',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '10:30',
                    status: 'pending'
                },
                {
                    id : 's00401_2',
                    screen : 1,
                    movie : 'm005',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '13:00',
                    status: 'pending'
                },
                {
                    id : 's00401_3',
                    screen : 1,
                    movie : 'm005',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '15:30',
                    status: 'pending'
                },
                {
                    id : 's00401_4',
                    screen : 1,
                    movie : 'm005',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '18:00',
                    status: 'pending'
                },
                {
                    id : 's00401_5',
                    screen : 1,
                    movie : 'm001',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '20:30',
                    status: 'pending'
                },
                {
                    id : 's00401_6',
                    screen : 1,
                    movie : 'm001',
                    total_seats : 200,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J'],
                        column : 20,
                        total_seats : 200,
                        price : 160
                    },
                    time : '22:45',
                    status: 'pending'
                },
                {
                    id : 's00402_1',
                    screen : 2,
                    movie : 'm006',
                    total_seats : 260,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 210
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M'],
                        column : 20,
                        total_seats : 200,
                        price : 170
                    },
                    time : '11:30',
                    status: 'pending'
                },
                {
                    id : 's00402_2',
                    screen : 2,
                    movie : 'm006',
                    total_seats : 260,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 210
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M'],
                        column : 20,
                        total_seats : 200,
                        price : 170
                    },
                    time : '14:30',
                    status: 'pending'
                },
                {
                    id : 's00402_3',
                    screen : 2,
                    movie : 'm006',
                    total_seats : 260,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 210
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M'],
                        column : 20,
                        total_seats : 200,
                        price : 170
                    },
                    time : '17:30',
                    status: 'pending'
                },
                {
                    id : 's00402_4',
                    screen : 2,
                    movie : 'm006',
                    total_seats : 260,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 210
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M'],
                        column : 20,
                        total_seats : 200,
                        price : 170
                    },
                    time : '20:30',
                    status: 'pending'
                }
            ]
        },

        {
            id : 'c005',
            name : 'Maximus Cineplex',
            location : 'Aaluva',
            screen_count : 2,
            shows : [
                {
                    id : 's00501_1',
                    screen : 1,
                    movie : 'm007',
                    total_seats : 300,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '10:30',
                    status: 'pending'
                },
                {
                    id : 's00501_2',
                    screen : 1,
                    movie : 'm007',
                    total_seats : 300,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '14:00',
                    status: 'pending'
                },
                {
                    id : 's00501_3',
                    screen : 1,
                    movie : 'm007',
                    total_seats : 300,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '17:30',
                    status: 'pending'
                },
                {
                    id : 's00501_4',
                    screen : 1,
                    movie : 'm007',
                    total_seats : 300,
                    premium_seats : {
                        row : ['A','B','C'],
                        column : 20,
                        total_seats : 60,
                        price : 250
                    },
                    normal_seats : {
                        row : ['D','E','F','G','H','I','J','K','L','M','N','O'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '21:00',
                    status: 'pending'
                },
                {
                    id : 's00502_1',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '10:30',
                    status: 'pending'
                },
                {
                    id : 's00502_2',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '13:00',
                    status: 'pending'
                },
                {
                    id : 's00502_3',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '15:30',
                    status: 'pending'
                },
                {
                    id : 's00502_4',
                    screen : 2,
                    movie : 'm002',
                    total_seats : 240,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '18:00',
                    status: 'pending'
                },
                {
                    id : 's00502_5',
                    screen : 2,
                    movie : 'm008',
                    total_seats : 240,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '20:30',
                    status: 'pending'
                },
                {
                    id : 's00502_6',
                    screen : 2,
                    movie : 'm008',
                    total_seats : 240,
                    premium_seats : {
                        row : [],
                        column : 0,
                        total_seats : 0,
                        price : 0
                    },
                    normal_seats : {
                        row : ['A','B','C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 240,
                        price : 180
                    },
                    time : '23:00',
                    status: 'pending'
                }
            ]
        },

        {
            id : 'c006',
            name : 'PlayCine Theatre',
            location : 'Attingal',
            screen_count : 1,
            shows : [
                {
                    id : 's006_1',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 20,
                        total_seats : 40,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 200,
                        price : 150
                    },
                    time : '10:30',
                    status: 'pending'
                },

                {
                    id : 's006_2',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 20,
                        total_seats : 40,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 200,
                        price : 150
                    },
                    time : '13:00',
                    status: 'pending'
                },

                {
                    id : 's006_3',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 20,
                        total_seats : 40,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 200,
                        price : 150
                    },
                    time : '15:30',
                    status: 'pending'
                },

                {
                    id : 's006_4',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 20,
                        total_seats : 40,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 200,
                        price : 150
                    },
                    time : '18:00',
                    status: 'pending'
                },

                {
                    id : 's006_5',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 20,
                        total_seats : 40,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 200,
                        price : 150
                    },
                    time : '20:30',
                    status: 'pending'
                },

                {
                    id : 's006_6',
                    screen : 1,
                    movie : 'm003',
                    total_seats : 240,
                    premium_seats : {
                        row : ['A','B'],
                        column : 20,
                        total_seats : 40,
                        price : 200
                    },
                    normal_seats : {
                        row : ['C','D','E','F','G','H','I','J','K','L'],
                        column : 20,
                        total_seats : 200,
                        price : 150
                    },
                    time : '23:00',
                    status: 'pending'
                },
            ]
        }
    ]
}








