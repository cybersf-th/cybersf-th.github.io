
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu-btn'), links=document.querySelector('.navlinks');
 if(menu&&links) menu.addEventListener('click',()=>links.classList.toggle('show'));
 const input=document.getElementById('siteSearch'), results=document.getElementById('searchResults');
 if(input&&results){
  const items=[
   ['กฎหมายไซเบอร์','พ.ร.บ.คอมพิวเตอร์ PDPA และ พ.ร.บ.การรักษาความมั่นคงปลอดภัยไซเบอร์','law.html'],
   ['ภัยคุกคามออนไลน์','ฟิชชิง มัลแวร์ แรนซัมแวร์ หลอกลงทุน และขโมยบัญชี','threats.html'],
   ['วิธีป้องกันภัย','รหัสผ่าน 2FA ตรวจลิงก์ สำรองข้อมูล และอัปเดตระบบ','protection.html'],
   ['สิทธิออนไลน์','สิทธิในข้อมูลส่วนบุคคล ความเป็นส่วนตัว และหน้าที่พลเมืองดิจิทัล','rights.html'],
   ['กรณีศึกษา','สถานการณ์จำลองและแนวทางรับมือภัยไซเบอร์','cases.html'],
   ['เกมตอบคำถาม','แบบทดสอบความรู้ไซเบอร์ 10 ข้อพร้อมคะแนน','quiz.html']
  ];
  const render=(q='')=>{
   const found=items.filter(x=>(x.join(' ')+' ').toLowerCase().includes(q.toLowerCase()));
   results.innerHTML=found.length?found.map(x=>`<a class="card" href="${x[2]}"><h3>${x[0]}</h3><p>${x[1]}</p><span class="tag">อ่านเพิ่มเติม →</span></a>`).join(''):'<p class="muted">ไม่พบหัวข้อที่ค้นหา ลองใช้คำอื่น</p>';
  };
  render(); input.addEventListener('input',e=>render(e.target.value.trim()));
 }
});
