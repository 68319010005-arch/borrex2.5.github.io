// รันสคริปต์เมื่อโหลดหน้าเว็บเสร็จสิ้น
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. ลูกเล่นเอฟเฟกต์พิมพ์ดีด (Typewriter Effect) สำหรับชื่อ
    const nameText = "วรเมธ อินรีย์";
    const typewriterElement = document.getElementById("typewriter-name");
    let index = 0;

    function typeWriter() {
        if (index < nameText.length) {
            typewriterElement.innerHTML += nameText.charAt(index);
            index++;
            setTimeout(typeWriter, 150); // ความเร็วในการพิมพ์ (มิลลิวินาที)
        }
    }
    typeWriter(); // เริ่มทำงานอัตโนมัติ

    // 2. ลูกเล่นปุ่มสลับโหมด มืด / สว่าง (Dark / Light Mode)
    const themeToggleBtn = document.getElementById("theme-toggle");
    
    themeToggleBtn.addEventListener("click", () => {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        if (currentTheme === "dark") {
            document.documentElement.removeAttribute("data-theme");
            themeToggleBtn.innerHTML = "🌙 เปลี่ยนโหมด";
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            themeToggleBtn.innerHTML = "☀️ เปลี่ยนโหมด";
        }
    });

    // 3. ลูกเล่นปุ่มกด "แสดงความสามารถพิเศษ"
    const revealBtn = document.getElementById("reveal-btn");
    const talentText = document.getElementById("special-talent");

    revealBtn.addEventListener("click", () => {
        talentText.classList.toggle("hidden"); // สลับสถานะซ่อน/แสดง
        if (talentText.classList.contains("hidden")) {
            revealBtn.innerHTML = "คลิกเพื่อดูความสามารถพิเศษ";
        } else {
            revealBtn.innerHTML = "ซ่อนความสามารถพิเศษ";
        }
    });

    // 4. ลูกเล่นการ์ดเอียงตามเมาส์ (3D Tilt Effect)
    const card = document.getElementById("profile-card");

    card.addEventListener("mousemove", (e) => {
        const cardRect = card.getBoundingClientRect();
        // คำนวณตำแหน่งเมาส์เมื่อเทียบกับจุดกึ่งกลางของการ์ด
        const cardX = e.clientX - cardRect.left - cardRect.width / 2;
        const cardY = e.clientY - cardRect.top - cardRect.height / 2;
        
        // แปลงเป็นองศาในการเอียง (หาร 15 เพื่อไม่ให้เอียงมากจนเกินไป)
        const tiltX = (cardY / (cardRect.height / 2)) * -10;
        const tiltY = (cardX / (cardRect.width / 2)) * 10;

        card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    });

    // คืนค่ารูปทรงเดิมเมื่อเมาส์เลื่อนออกจากการ์ด
    card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    });
});