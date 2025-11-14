const products = [
    { 
        id: 1, 
        name: "มะม่วงน้ำดอกไม้", 
        price: 60, 
        image: "https://plus.unsplash.com/premium_photo-1724255863045-2ad716767715?w=500&auto=format&fit=crop&q=60",
        description: "มะม่วงน้ำดอกไม้หวานฉ่ำ เนื้อเนียน หอมอร่อย เหมาะสำหรับกินสดหรือทำข้าวเหนียวมะม่วง"
    },
    { 
        id: 2, 
        name: "ทุเรียนหมอนทอง", 
        price: 150, 
        image: "https://images.unsplash.com/photo-1588482415422-a061902e00a4?w=500&auto=format&fit=crop&q=60",
        description: "หมอนทองเนื้อแน่น หวานมัน กลิ่นหอมเฉพาะตัว คัดเกรดคุณภาพ"
    },
    { 
        id: 3, 
        name: "ส้มสายน้ำผึ้ง", 
        price: 90, 
        image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=500&auto=format&fit=crop&q=60",
        description: "ส้มสายน้ำผึ้งเนื้อฉ่ำ เปรี้ยวหวานกำลังดี สดชื่นทุกคำ"
    },
    { 
        id: 4, 
        name: "ฝรั่งกิมจู", 
        price: 40, 
        image: "https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?w=500&auto=format&fit=crop&q=60",
        description: "ฝรั่งกิมจูเนื้อกรอบ หวานน้อยๆ สดใหม่จากสวน"
    },
    { 
        id: 5, 
        name: "กล้วยน้ำว้า", 
        price: 35, 
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500&auto=format&fit=crop&q=60",
        description: "กล้วยน้ำว้าสุกกำลังดี เนื้อเหนียวนุ่ม หวานธรรมชาติ"
    },
    { 
        id: 6, 
        name: "แอปเปิลฟูจิ", 
        price: 55, 
        image: "https://plus.unsplash.com/premium_photo-1724249989963-9286e126af81?w=500&auto=format&fit=crop&q=60",
        description: "แอปเปิลฟูจิหวานกรอบ กลิ่นหอม กัดแล้วสดชื่น"
    },
    { 
        id: 7, 
        name: "องุ่นแดงไร้เมล็ด", 
        price: 120, 
        image: "https://images.unsplash.com/photo-1641210444019-f61749d2951f?w=500&auto=format&fit=crop&q=60",
        description: "องุ่นแดงไร้เมล็ดลูกใหญ่ หวานฉ่ำ เคี้ยวง่าย"
    },
    { 
        id: 8, 
        name: "แตงโม", 
        price: 30, 
        image: "https://plus.unsplash.com/premium_photo-1724256227267-cfe917bc1d9b?w=500&auto=format&fit=crop&q=60",
        description: "แตงโมแดงเนื้อฉ่ำ หวานสดชื่น เหมาะสำหรับคลายร้อน"
    },
    { 
        id: 9, 
        name: "สับปะรด", 
        price: 45, 
        image: "https://images.unsplash.com/photo-1490885578174-acda8905c2c6?w=500&auto=format&fit=crop&q=60",
        description: "สับปะรดหวานอมเปรี้ยว กลิ่นหอม เนื้อแน่น"
    },
    { 
        id: 10, 
        name: "มังคุด", 
        price: 80, 
        image: "https://images.unsplash.com/photo-1627998393358-06afa811bf77?w=500&auto=format&fit=crop&q=60",
        description: "มังคุดเนื้อขาวนุ่ม หวานฉ่ำ คัดผลสวย"
    },
    { 
        id: 11, 
        name: "ลำไย", 
        price: 95, 
        image: "https://images.unsplash.com/photo-1597975371283-5461cdf69d5e?w=500&auto=format&fit=crop&q=60",
        description: "ลำไยเนื้อหนา หวานหอม สดใหม่จากสวน"
    },
    { 
        id: 12, 
        name: "ลูกแพร์", 
        price: 65, 
        image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=500&auto=format&fit=crop&q=60",
        description: "ลูกแพร์หวานกรอบ น้ำเยอะ กินแล้วสดชื่น"
    },
    { 
        id: 13, 
        name: "กีวี", 
        price: 70, 
        image: "https://images.unsplash.com/photo-1585059895524-72359e06133a?w=500&auto=format&fit=crop&q=60",
        description: "กีวีเปรี้ยวหวานลงตัว อุดมวิตามินซี"
    },
    { 
        id: 14, 
        name: "เชอร์รี", 
        price: 180, 
        image: "https://images.unsplash.com/photo-1528821154947-1aa3d1b74941?w=500&auto=format&fit=crop&q=60",
        description: "เชอร์รีสดนำเข้า ลูกใหญ่ หวานอมเปรี้ยว"
    },
    { 
        id: 15, 
        name: "มะละกอ", 
        price: 35, 
        image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=500&auto=format&fit=crop&q=60",
        description: "มะละกอสุกหวาน เนื้อนิ่ม ทานง่าย ย่อยง่าย"
    },
    { 
        id: 16, 
        name: "สตรอว์เบอร์รี", 
        price: 150, 
        image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=500&auto=format&fit=crop&q=60",
        description: "สตรอว์เบอร์รีแดงสด หวานอมเปรี้ยว สดจากไร่"
    },
    { 
        id: 17, 
        name: "เงาะ", 
        price: 50, 
        image: "https://images.unsplash.com/photo-1704079617783-3a65c68b5d8f?w=500&auto=format&fit=crop&q=60",
        description: "เงาะเนื้อกรอบ หวานชุ่มฉ่ำ ปอกง่าย"
    },
    { 
        id: 18, 
        name: "ลิ้นจี่", 
        price: 90, 
        image: "https://plus.unsplash.com/premium_photo-1722851544001-8c5ba85ae141?w=500&auto=format&fit=crop&q=60",
        description: "ลิ้นจี่หอมหวาน เนื้อเด้ง ฉ่ำในทุกคำ"
    },
    { 
        id: 19, 
        name: "ชมพู่", 
        price: 55, 
        image: "https://kuedchang.wordpress.com/wp-content/uploads/2015/08/original-1369219340521.png?w=300",
        description: "ชมพู่แดงสด เนื้อกรอบ น้ำเยอะ หวานหอม"
    },
    { 
        id: 20, 
        name: "ขนุน", 
        price: 40, 
        image: "https://images.unsplash.com/photo-1624711078028-19ed36a91f02?w=500&auto=format&fit=crop&q=60",
        description: "ขนุนเนื้อหนา หวานหอม เคี้ยวเพลิน"
    }
]

export default products
