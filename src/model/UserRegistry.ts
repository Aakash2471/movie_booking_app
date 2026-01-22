export type userProperties = {
    id: string,
    name: string,
    email:string,
    password:string,
    bookings: userBookingProperties[];
}

export type userBookingProperties = {
    movie_id: string,
    cinema_id: string,
    show_id: string,
    time : string
    date: string,
    status: 'upcoming'|'over',
    seats: string[],
    amount: number
}

export const UserRegistry: userProperties[] = [
    {
        id : 'uid00001',
        name : 'Aakash.S',
        password : 'aak123',
        email : 'aakash@gmail.com',
        bookings:[],
    },
     {
        id : 'uid00002',
        name : 'Mohan.G',
        password : 'moh123',
        email : 'mohan@gmail.com',
        bookings:[],
    },
    {
        id : 'uid00003',
        name : 'Stephin V',
        password : 'ste123',
        email : 'stephin@gmail.com',
        bookings:[],
    },
]