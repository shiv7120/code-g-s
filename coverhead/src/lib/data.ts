import { BedDouble, Bath, Wifi, Mountain, Trees, Snowflake, Flame, ParkingCircle } from 'lucide-react';

export const properties = [
    {
        id: 'prop-1',
        name: 'Serene Forest Cabin',
        location: 'Whispering Pines, CO',
        price: 250,
        rating: 4.8,
        amenities: [
            { name: '2 Beds', icon: BedDouble },
            { name: '1 Bath', icon: Bath },
            { name: 'Wi-Fi', icon: Wifi },
            { name: 'Forest', icon: Trees },
        ],
        image: 'cabin-1',
        coords: { lat: 39.7392, lng: -104.9903 }, // Near Denver
    },
    {
        id: 'prop-2',
        name: 'Mountain-Top Lodge',
        location: 'Aspen, CO',
        price: 600,
        rating: 4.9,
        amenities: [
            { name: '5 Beds', icon: BedDouble },
            { name: '4 Baths', icon: Bath },
            { name: 'Mountain', icon: Mountain },
            { name: 'Ski-in/out', icon: Snowflake },
        ],
        image: 'lodge-1',
        coords: { lat: 39.1911, lng: -106.8175 }, // Aspen
    },
    {
        id: 'prop-3',
        name: 'Cozy Riverside Retreat',
        location: 'Estes Park, CO',
        price: 320,
        rating: 4.7,
        amenities: [
            { name: '3 Beds', icon: BedDouble },
            { name: '2 Baths', icon: Bath },
            { name: 'Fireplace', icon: Flame },
            { name: 'Wi-Fi', icon: Wifi },
        ],
        image: 'cabin-2',
        coords: { lat: 40.3772, lng: -105.5217 }, // Estes Park
    },
    {
        id: 'prop-4',
        name: 'The Grand View Chalet',
        location: 'Breckenridge, CO',
        price: 750,
        rating: 5.0,
        amenities: [
            { name: '6 Beds', icon: BedDouble },
            { name: '5 Baths', icon: Bath },
            { name: 'Mountain', icon: Mountain },
            { name: 'Parking', icon: ParkingCircle },
        ],
        image: 'lodge-2',
        coords: { lat: 39.4817, lng: -106.0384 }, // Breckenridge
    },
    {
        id: 'prop-5',
        name: 'Rustic Creekside Cabin',
        location: 'Telluride, CO',
        price: 410,
        rating: 4.8,
        amenities: [
            { name: '2 Beds', icon: BedDouble },
            { name: '2 Baths', icon: Bath },
            { name: 'Fireplace', icon: Flame },
            { name: 'Forest', icon: Trees },
        ],
        image: 'cabin-3',
        coords: { lat: 37.9375, lng: -107.8123 }, // Telluride
    },
    {
        id: 'prop-6',
        name: 'The A-Frame Dream',
        location: 'Grand Lake, CO',
        price: 290,
        rating: 4.9,
        amenities: [
            { name: '1 Bed', icon: BedDouble },
            { name: '1 Bath', icon: Bath },
            { name: 'Wi-Fi', icon: Wifi },
            { name: 'Forest', icon: Trees },
        ],
        image: 'lodge-3',
        coords: { lat: 40.2522, lng: -105.8236 }, // Grand Lake
    },
];

export type Property = typeof properties[0];
export type Amenity = typeof properties[0]['amenities'][0];
