const person = {
  gender: true, //true=female,false=male
  ismarried: true, //true=single,false=married
  subject: ["Thai", "Art", "China"],
  studentid: 674259021,
  name: "Wilasinee",
  lastname: "Chanthanasot",
  address: {
    number: "91/11",
    subDistrict: "Thong Thong",
    district: "Tha Muang",
    province: "kanchanaburi",
    postalCode: "71110",
  },
};
let title = person.gender ? (person.ismarried ? "นางสาว" : "นาง") : "นาย";
const [two, three, one] = person.subject;
console.log(`
    รหัสนักศึกษา  ${person.studentid}
    สวัสดี    ${title} ${person.name}
    นามสกุล  ${person.lastname}
    วิชาที่ชอบตามลำดับ   ${one},${two},${three}
    ที่อยู่     ${person.address.number}
        ต.  ${person.address.subDistrict}
        อ.  ${person.address.district}
        จ.  ${person.address.province}
            ${person.address.postalCode}
    `);
