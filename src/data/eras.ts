export interface EraData {
    id: string;
    name: string;
    description: string;
    image: string; // Icon image
    posterCover: string; // Main cover image for the section
    books: { title: string; cover: string }[];
}

export const erasData: EraData[] = [
    {
        id: "old-republic",
        name: "The Old Repubblic",
        description: "Thousands of years before the Skywalker Saga, the Jedi and Sith wage war across the galaxy. This is the era of legends, ancient artifacts, and the Mandalorians' rise.",
        image: "/eralogo/era1_off_7f296355.png",
        posterCover: "/placeholders/old-republic.jpg",
        books: [
            { title: "Knights of the Old Republic", cover: "/placeholders/kotor.jpg" },
            { title: "The Sith Lords", cover: "/placeholders/sith.jpg" },
            { title: "Revan", cover: "/placeholders/revan.jpg" }
        ]
    },
    {
        id: "high-republic",
        name: "The High Republic",
        description: "Centuries before the Skywalker Saga, the Jedi are at their height, protecting the galaxy as Republic pioneers push out into new territories.",
        image: "/eralogo/era2_218980de.png",
        posterCover: "/placeholders/high-republic.jpg",
        books: [
            { title: "Light of the Jedi", cover: "/placeholders/hr1.jpg" },
            { title: "The Rising Storm", cover: "/placeholders/hr2.jpg" },
            { title: "The Fallen Star", cover: "/placeholders/hr3.jpg" }
        ]
    },
    {
        id: "fall-jedi",
        name: "Fall of the Jedi",
        description: "The declining years of the Republic, seeing the return of the Sith, the Clone Wars, and the tragic fall of the Jedi Order.",
        image: "/eralogo/era3_bb90bcab.png",
        posterCover: "/placeholders/fall-jedi.jpg",
        books: [
            { title: "The Phantom Menace", cover: "/placeholders/ep1.jpg" },
            { title: "Attack of the Clones", cover: "/placeholders/ep2.jpg" },
            { title: "Revenge of the Sith", cover: "/placeholders/ep3.jpg" }
        ]
    },
    {
        id: "reign-empire",
        name: "Reign of the Empire",
        description: "The dark times. The Empire rules with an iron fist. The Jedi are hunted, and the seeds of rebellion are sown in silence.",
        image: "/eralogo/era4_9f138687.png",
        posterCover: "/placeholders/empire.jpg",
        books: [
            { title: "The Bad Batch", cover: "/placeholders/badbatch.jpg" },
            { title: "Solo", cover: "/placeholders/solo.jpg" },
            { title: "Obi-Wan Kenobi", cover: "/placeholders/obi.jpg" }
        ]
    },
    {
        id: "age-rebellion",
        name: "Age of Rebellion",
        description: "A small band of rebels dares to strike back against the Empire. Hope is kindled, and heroes rise to liberate the galaxy.",
        image: "/eralogo/era5_67cf4464.png",
        posterCover: "/placeholders/rebellion.jpg",
        books: [
            { title: "A New Hope", cover: "/placeholders/ep4.jpg" },
            { title: "The Empire Strikes Back", cover: "/placeholders/ep5.jpg" },
            { title: "Return of the Jedi", cover: "/placeholders/ep6.jpg" }
        ]
    },
    {
        id: "new-republic",
        name: "The New Republic",
        description: "The Empire has fallen, but the galaxy is lawless. The Mandalorian travels the outer rim, and new threats emerge from the shadows.",
        image: "/eralogo/era6_abd16787.png",
        posterCover: "/placeholders/mando.jpg",
        books: [
            { title: "The Mandalorian", cover: "/placeholders/mando1.jpg" },
            { title: "Book of Boba Fett", cover: "/placeholders/boba.jpg" },
            { title: "Ahsoka", cover: "/placeholders/ahsoka.jpg" }
        ]
    },
    {
        id: "first-order",
        name: "Rise of the First Order",
        description: "A new darkness rises from the ashes of the Empire. The Resistance stands alone against the might of the First Order.",
        image: "/eralogo/era7_97f8dddf.png",
        posterCover: "/placeholders/sequel.jpg",
        books: [
            { title: "The Force Awakens", cover: "/placeholders/ep7.jpg" },
            { title: "The Last Jedi", cover: "/placeholders/ep8.jpg" },
            { title: "The Rise of Skywalker", cover: "/placeholders/ep9.jpg" }
        ]
    }
];
