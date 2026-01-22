export type BookingProperties = {
    booking_id: string;
    user_id : string;
    movie_id: string,
    cinema_id: string,
    show_id: string,
    time : string
    date: Date,
    status: 'upcoming'|'over',
    seats: string[],
    amount: number
}

export const BookingRegistry: BookingProperties[] = []