class HotelReservation{

    constructor(roomNumber,pricePerNight,isAvailable=true,guestName=null,nights=0) {
        this.roomNumber = roomNumber;
        this.pricePerNight = pricePerNight;
        this.isAvailable = isAvailable;
        this.guestName = guestName;
        this.nights = nights;
    }
    book(guestName, nights){
        if(!this.isAvailable){
            console.log(`Room ${this.roomNumber} is not available.`)
        }else {
            this.guestName = guestName;
            this.nights = nights;
            this.isAvailable = false;
            console.log(`Room ${this.roomNumber} reserved for ${this.guestName} (${this.nights} nights)`)
        }
    }
    checkout(){
        if(this.isAvailable){
            console.log(`Room ${this.roomNumber} is already free`)
            return 0
        }else {
            console.log(`Guest ${this.guestName} checked out. Total: ${this.pricePerNight*this.nights}€`)
            return this.pricePerNight*this.nights;
        }
    }
    info(){
        if(this.isAvailable){
            console.log(`Room ${this.roomNumber} | Price: ${this.pricePerNight}€/night | Available: ${this.isAvailable}`)
        }else console.log(`Room ${this.roomNumber} | Occupied by ${this.guestName} (${this.nights} nights)`)
    }
}

let rooms = [
    new HotelReservation(101, 80),
    new HotelReservation(102, 60),
    new HotelReservation(201, 120)
];

avalibleRooms = rooms.filter((room) => room.isAvailable)
number = 101
searchRoom = rooms.find((room) => room.roomNumber === number)
totalCheckouts = rooms.reduce((total, room) => total + room.checkout(), 0)
console.log(avalibleRooms)
console.log(searchRoom)
console.log(totalCheckouts)



