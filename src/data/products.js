// src/data/products.js

export const products = [
    {
        id: 1,
        team: "Argentina",
        year: 2025,
        type: "Local",
        league: "Selección",
        isRetro: false,
        price: 85 * 550,
        img: "https://acdn-us.mitiendanube.com/stores/003/050/320/products/img_9548-aded78e523233507ef17619362319700-1024-1024.webp",
        tag: "Campeón"
    },
    {
        id: 2,
        team: "Fiorentina",
        year: 1989,
        type: "Retro",
        league: "Serie A",
        isRetro: true,
        price: 110 * 550,
        img: "https://acdn-us.mitiendanube.com/stores/003/050/320/products/img_0674-a78ef9b1848b0a802217643563016045-1024-1024.webp",
        tag: "Clásico"
    },
    {
        id: 3,
        team: "Boca Juniors",
        year: 2024,
        type: "Local",
        league: "Liga Argentina",
        isRetro: false,
        price: 90 * 550,
        img: "https://acdn-us.mitiendanube.com/stores/003/050/320/products/img_9970-2aeb484fd3d58a903b17630413250928-640-0.webp",
        tag: "Nuevo"
    },
    {
        id: 4,
        team: "Manchester United",
        year: 2008,
        type: "Retro",
        league: "Premier League",
        isRetro: true,
        price: 120 * 550,
        img: "https://acdn-us.mitiendanube.com/stores/003/050/320/products/img_5060-058bab48f097bb225217273703566221-1024-1024.webp",
        tag: null
    },
    {
        id: 5,
        team: "Inter Miami",
        year: 2024,
        type: "Rosa",
        league: "MLS",
        isRetro: false,
        price: 95 * 550,
        img: "https://acdn-us.mitiendanube.com/stores/003/050/320/products/img_3142-25e6026de6db8702af17478587765532-1024-1024.webp",
        tag: "Messi"
    },
    {
        id: 6,
        team: "Real Madrid",
        year: 2017,
        type: "Final Cardiff",
        league: "La Liga",
        isRetro: true,
        price: 100 * 550,
        img: "https://acdn-us.mitiendanube.com/stores/003/050/320/products/img_7012-21ab1928a9077bde6a17573545937398-1024-1024.webp",
        tag: null
    },

    // Added to complete the first 8 (keeps the original 6 first)
    {
        id: 7,
        team: "Manchester City",
        year: 2024,
        type: "Local",
        league: "Premier League",
        isRetro: false,
        price: 95 * 550,
        img: "https://acdn-us.mitiendanube.com/stores/003/050/320/products/img_4435-6de8f5423b9f62108717509843044811-1024-1024.webp",
        tag: "Campeón"
    },
    {
        id: 8,
        team: "Liverpool",
        year: 2024,
        type: "Local",
        league: "Premier League",
        isRetro: false,
        price: 90 * 550,
        img: "https://acdn-us.mitiendanube.com/stores/003/050/320/products/img_7058-7361ec655f1f69747f17574461932673-1024-1024.webp",
        tag: "Nuevo"
    },

    // Expanded mock (ids 9..40) - precios convertidos a ARS (~USD * 550) y formato multilinea
    {
        id: 9,
        team: "Arsenal",
        year: 2004,
        type: "Invincibles",
        league: "Premier League",
        isRetro: true,
        price: 71500, // 130 * 550
        img: "https://placehold.co/400x500/EF0107/ffffff?text=Arsenal+2004",
        tag: "Histórico"
    },
    {
        id: 10,
        team: "Chelsea",
        year: 2012,
        type: "Final Munich",
        league: "Premier League",
        isRetro: true,
        price: 60500, // 110 * 550
        img: "https://placehold.co/400x500/034694/ffffff?text=Chelsea+2012",
        tag: null
    },
    {
        id: 11,
        team: "Newcastle",
        year: 1996,
        type: "Local",
        league: "Premier League",
        isRetro: true,
        price: 55000, // 100 * 550
        img: "https://placehold.co/400x500/000000/ffffff?text=Newcastle+1996",
        tag: null
    },
    {
        id: 12,
        team: "Atlético Madrid",
        year: 2024,
        type: "Local",
        league: "La Liga",
        isRetro: false,
        price: 46750, // 85 * 550
        img: "https://placehold.co/400x500/CB3524/ffffff?text=Atleti+2024",
        tag: null
    },
    {
        id: 13,
        team: "Barcelona",
        year: 2011,
        type: "Wembley",
        league: "La Liga",
        isRetro: true,
        price: 77000, // 140 * 550
        img: "https://placehold.co/400x500/A50044/EDBB00?text=Barca+2011",
        tag: "Messi"
    },
    {
        id: 14,
        team: "Valencia",
        year: 2000,
        type: "Final UCL",
        league: "La Liga",
        isRetro: true,
        price: 52250, // 95 * 550
        img: "https://placehold.co/400x500/ffffff/000000?text=Valencia+2000",
        tag: "Clásico"
    },
    {
        id: 15,
        team: "Napoli",
        year: 1989,
        type: "Maradona",
        league: "Serie A",
        isRetro: true,
        price: 82500, // 150 * 550
        img: "https://placehold.co/400x500/003C82/ffffff?text=Napoli+1989",
        tag: "Leyenda"
    },
    {
        id: 16,
        team: "Juventus",
        year: 1996,
        type: "Classic",
        league: "Serie A",
        isRetro: true,
        price: 60500, // 110 * 550
        img: "https://placehold.co/400x500/000000/FEBE10?text=Juventus+1996",
        tag: "Del Piero"
    },
    {
        id: 17,
        team: "AC Milan",
        year: 2007,
        type: "Local",
        league: "Serie A",
        isRetro: true,
        price: 66000, // 120 * 550
        img: "https://placehold.co/400x500/FB090B/000000?text=Milan+2007",
        tag: "Kaka"
    },
    {
        id: 18,
        team: "Inter Milan",
        year: 2024,
        type: "Local",
        league: "Serie A",
        isRetro: false,
        price: 49500, // 90 * 550
        img: "https://placehold.co/400x500/010E80/ffffff?text=Inter+2024",
        tag: "Scudetto"
    },
    {
        id: 19,
        team: "Roma",
        year: 2001,
        type: "Local",
        league: "Serie A",
        isRetro: true,
        price: 57750, // 105 * 550
        img: "https://placehold.co/400x500/8E1F2F/F0BC42?text=Roma+2001",
        tag: "Totti"
    },
    {
        id: 20,
        team: "Bayern Munich",
        year: 2013,
        type: "Treble",
        league: "Bundesliga",
        isRetro: true,
        price: 63250, // 115 * 550
        img: "https://placehold.co/400x500/DC052D/ffffff?text=Bayern+2013",
        tag: null
    },
    {
        id: 21,
        team: "Dortmund",
        year: 1997,
        type: "Retro",
        league: "Bundesliga",
        isRetro: true,
        price: 66000, // 120 * 550
        img: "https://placehold.co/400x500/FDE100/000000?text=Dortmund+1997",
        tag: "UCL Winner"
    },
    {
        id: 22,
        team: "Leverkusen",
        year: 2024,
        type: "Local",
        league: "Bundesliga",
        isRetro: false,
        price: 52250, // 95 * 550
        img: "https://placehold.co/400x500/E32219/000000?text=Leverkusen+2024",
        tag: "Nuevo"
    },
    {
        id: 23,
        team: "Boca Juniors",
        year: 2000,
        type: "Intercontinental",
        league: "Argentina",
        isRetro: true,
        price: 71500, // 130 * 550
        img: "https://placehold.co/400x500/003087/F1C40F?text=Boca+2000",
        tag: "Riquelme"
    },
    {
        id: 24,
        team: "Boca Juniors",
        year: 2024,
        type: "Local",
        league: "Argentina",
        isRetro: false,
        price: 46750, // 85 * 550
        img: "https://placehold.co/400x500/003087/F1C40F?text=Boca+2024",
        tag: null
    },
    {
        id: 25,
        team: "River Plate",
        year: 1996,
        type: "Libertadores",
        league: "Argentina",
        isRetro: true,
        price: 66000, // 120 * 550
        img: "https://placehold.co/400x500/ffffff/DA291C?text=River+1996",
        tag: "Francescoli"
    },
    {
        id: 26,
        team: "River Plate",
        year: 2024,
        type: "Local",
        league: "Argentina",
        isRetro: false,
        price: 46750, // 85 * 550
        img: "https://placehold.co/400x500/ffffff/DA291C?text=River+2024",
        tag: null
    },
    {
        id: 27,
        team: "Flamengo",
        year: 2019,
        type: "Libertadores",
        league: "Brasil",
        isRetro: true,
        price: 55000, // 100 * 550
        img: "https://placehold.co/400x500/C3281E/000000?text=Flamengo+2019",
        tag: "Gabigol"
    },
    {
        id: 28,
        team: "Santos",
        year: 2011,
        type: "Libertadores",
        league: "Brasil",
        isRetro: true,
        price: 60500, // 110 * 550
        img: "https://placehold.co/400x500/ffffff/000000?text=Santos+2011",
        tag: "Neymar"
    },
    {
        id: 29,
        team: "Brasil",
        year: 2002,
        type: "World Cup",
        league: "Selección",
        isRetro: true,
        price: 71500, // 130 * 550
        img: "https://placehold.co/400x500/FFDF00/009B3A?text=Brasil+2002",
        tag: "R9"
    },
    {
        id: 30,
        team: "Argentina",
        year: 1986,
        type: "Retro",
        league: "Selección",
        isRetro: true,
        price: 82500, // 150 * 550
        img: "https://placehold.co/400x500/75AADB/ffffff?text=ARG+1986",
        tag: "D10S"
    },
    {
        id: 31,
        team: "Argentina",
        year: 2022,
        type: "3 Estrellas",
        league: "Selección",
        isRetro: false,
        price: 55000, // 100 * 550
        img: "https://placehold.co/400x500/75AADB/ffffff?text=ARG+2022",
        tag: "GOAT"
    },
    {
        id: 32,
        team: "Mexico",
        year: 1999,
        type: "Retro",
        league: "Selección",
        isRetro: true,
        price: 52250, // 95 * 550
        img: "https://placehold.co/400x500/006847/ffffff?text=Mexico+1999",
        tag: null
    },
    {
        id: 33,
        team: "USA",
        year: 1994,
        type: "World Cup",
        league: "Selección",
        isRetro: true,
        price: 46750, // 85 * 550
        img: "https://placehold.co/400x500/0B69FF/ffffff?text=USA+1994",
        tag: null
    },
    {
        id: 34,
        team: "Celtic",
        year: 1967,
        type: "Lisbon Lions",
        league: "Scottish",
        isRetro: true,
        price: 77000, // 140 * 550
        img: "https://placehold.co/400x500/007A33/ffffff?text=Celtic+1967",
        tag: "Leyenda"
    },
    {
        id: 35,
        team: "Rangers",
        year: 1992,
        type: "Home",
        league: "Scottish",
        isRetro: false,
        price: 41250, // 75 * 550
        img: "https://placehold.co/400x500/0033A0/ffffff?text=Rangers+1992",
        tag: null
    },
    {
        id: 36,
        team: "Ajax",
        year: 1995,
        type: "Champions",
        league: "Eredivisie",
        isRetro: true,
        price: 66000, // 120 * 550
        img: "https://placehold.co/400x500/ED1C24/ffffff?text=Ajax+1995",
        tag: "Schmeichel"
    },
    {
        id: 37,
        team: "PSG",
        year: 2024,
        type: "Local",
        league: "Ligue 1",
        isRetro: false,
        price: 60500, // 110 * 550
        img: "https://placehold.co/400x500/004170/ffffff?text=PSG+2024",
        tag: "Neymar"
    },
    {
        id: 38,
        team: "Lyon",
        year: 2008,
        type: "Home",
        league: "Ligue 1",
        isRetro: true,
        price: 52250, // 95 * 550
        img: "https://placehold.co/400x500/E4002B/ffffff?text=Lyon+2008",
        tag: null
    },
    {
        id: 39,
        team: "MLS All-Star",
        year: 2023,
        type: "Especial",
        league: "MLS",
        isRetro: false,
        price: 44000, // 80 * 550
        img: "https://placehold.co/400x500/111827/ffffff?text=MLS+AllStar+2023",
        tag: "Edición"
    },
    {
        id: 40,
        team: "Wimbledon FC",
        year: 1988,
        type: "Retro",
        league: "Historic",
        isRetro: true,
        price: 54450, // 99 * 550
        img: "https://placehold.co/400x500/8B5E3C/ffffff?text=Wimbledon+1988",
        tag: "Classic"
    }
]