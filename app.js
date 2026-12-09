function priceForWeight(grams, customerId) {
  switch (customerId) {
    case "piyapranpriya":
      return piyapranpriyaRate(grams);

    case "nopKorn":
      return nopKornRate(grams);

    case "thnaKhar":
      return thnaKharRate(grams);

    case "chaTri":
      return chaTriRate(grams);

    case "HuntingDog":
      return HuntingDogRate(grams);
    
    case "Express":
      return ExpressRate(grams);

    case "OpLink":
      return OpLinkRate(grams);
    
    case "Koy":
      return KoyRate(grams);

    case "generalBest":
      return generalBestRate(grams);
    
    case "NattawatPotha":
      return NattawatPotha(grams);

    default:
      return generalRate(grams);

  }
}

function piyapranpriyaRate(grams) {
  if (grams < 100 || grams > 10000) {
    return null;
  }
  if (grams >= 100 && grams <= 199) {
    return 33;
  }
  if (grams >= 200 && grams <= 299) {
    return 33;
  }
  if (grams >= 300 && grams <= 399) {
    return 33;
  }
  if (grams >= 33 && grams <= 499) {
    return 33;
  }
  if (grams >= 500 && grams <= 999) {
    return 38;
  }
  if (grams >= 1000 && grams <= 1499) {
    return "Bag *1*1* = 58 , KEX = 58 ";
  }
  if (grams >= 1500 && grams <= 1999) {
    return "Bag *1*1* = 58 , KEX = 58 ";
  }
  if (grams >= 2000 && grams <= 2499) {
    return "BAg = 68 & กล่อง D-7 & Dตัด = 73";
  }
  if (grams >= 2500 && grams <= 2999) {
    return "BAg = 68 & กล่อง D-7 & Dตัด = 73";
  }
  if (grams >= 3000 && grams <= 3499) {
    return "✉BAG = 73 , กล่อง D-7 & กล่อง Dตัดแปลง = 78";
  }
  if (grams >= 3500 && grams <= 3999) {
    return "✉BAG = 78 , กล่อง D-7 & กล่อง Dตัดแปลง =78";
  }
  if (grams >= 4000 && grams <= 4499) {
    return "✉BAG = 83 , กล่อง D-7 & กล่อง Dตัดแปลง =88";
  }
  if (grams >= 4500 && grams <= 4999) {
    return "✉BAG = 88 , กล่อง D-7 & กล่อง Dตัดแปลง =88";
  }
  if (grams >= 5000 && grams <= 5499) {
    return "✉BAG = 103 , กล่อง D-7 & กล่อง Dตัดแปลง =103";
  }
  if (grams >= 5500 && grams <= 5999) {
    return 108;
  }
  if (grams >= 6000 && grams <= 6499) {
    return 113;
  }
  if (grams >= 6500 && grams <= 6999) {
    return 118;
  }
  if (grams >= 7000 && grams <= 7499) {
    return 123;
  }
  if (grams >= 7500 && grams <= 7999) {
    return 128;
  }
  if (grams >= 8000 && grams <= 8499) {
    return 133;
  }
  if (grams >= 8500 && grams <= 8999) {
    return 138;
  }
  if (grams >= 9000 && grams <= 9499) {
    return 143;
  }
  if (grams >= 9500 && grams <= 10000) {
    return 148;
  }
  return null;
}

function generalRate(grams) {
  if (grams < 100 || grams > 10000) {
    return null;
  }
  if (grams >= 100 && grams <= 199) {
    return "BAG 33 กล่อง AA-A = 33 // AB-2A = 38 //B = 43 // C = 48";
  }
  if (grams >= 200 && grams <= 299) {
    return "BAG 33 กล่อง AA-A = 33 // AB-2A = 38 // B = 48 //C = 48";
  }
  if (grams >= 300 && grams <= 399) {
    return "✉BAG 33 กล่อง AA-A = 33 // AB-2A = 38 // B = 48 //C = 48";
  }
  if (grams >= 400 && grams <= 499) {
    return "✉BAG 33 กล่อง AA-A = 33 // AB-2A = 38 // B = 48  //C = 53 , D = 58";
  }
  if (grams >= 500 && grams <= 999) {
    return "✉BAG 38 กล่อง 📦 B-2B = 48 // C = 53 , D = 58";
  }
  if (grams >= 1000 && grams <= 1499) {
    return "✉BAG 48 ถึง 53 กล่อง 📦 C = 63 & D = 68 กล่อง E =73";
  }
  if (grams >= 1500 && grams <= 1999) {
    return "✉BAG 48 กล่อง 📦 E-Fเล็ก = 63-68 กล่อง E =73 ";
  }
  if (grams >= 2000 && grams <= 2499) {
    return "✉BAG 63 ถึง 68 กล่อง 📦 กล่อง E = 73-78 ,Fใหญ่-G = 73-78-79";
  }
  if (grams >= 2500 && grams <= 2999) {
    return "✉BAG 78 กล่อง 📦 G = 78-83";
  }
  if (grams >= 3000 && grams <= 3499) {
    return "✉BAG 83 กล่อง 88 📦 H = 113-123";
  }
  if (grams >= 3500 && grams <= 3999) {
    return "✉BAG 93 ถึง 98 กล่อง 📦 I = 158-188";
  }
  if (grams >= 4000 && grams <= 4499) {
    return "✉BAG 103 ถึง 108 กล่อง 📦 I = 188-213";
  }
  if (grams >= 4500 && grams <= 4999) {
    return " 📦 113 ถึง 118 ";
  }
  if (grams >= 5000 && grams <= 5499) {
    return " 123 ถึง 133  ";
  }
  if (grams >= 5500 && grams <= 5999) {
    return " 138 ถึง 143 ";
  }
  if (grams >= 6000 && grams <= 6499) {
    return " 150 ถึง  153 ";
  }
  if (grams >= 6500 && grams <= 6999) {
    return " 188 ถึง 198";
  }
  if (grams >= 7000 && grams <= 7499) {
    return " 198";
  }
  if (grams >= 7500 && grams <= 7999) {
    return " 213 หรือ หากเป็นพัสดุชิ้นใหญ่ คิดราคาตามระบบ";
  }
  if (grams >= 8000 && grams <= 8499) {
    return " 238 หรือ หากเป็นพัสดุชิ้นใหญ่ คิดราคาตามระบบ";
  }
  if (grams >= 8500 && grams <= 8999) {
    return "248 หรือ หากเป็นพัสดุชิ้นใหญ่ คิดราคาตามระบบ";
  }
  if (grams >= 9000 && grams <= 9499) {
    return " 258 หรือ หากเป็นพัสดุชิ้นใหญ่ คิดราคาตามระบบ ";
  }
  if (grams >= 9500 && grams <= 10000) {
    return " 288 หรือ หากเป็นพัสดุชิ้นใหญ่ คิดราคาตามระบบ ";
  }
  return null;
}
function thnaKharRate(grams) {
  if (grams < 4000 || grams > 10000) {
    return null;
  }
  if (grams >= 4000 && grams <= 5000) {
    return "EMS = 83 , DHL = 78";
  }
  if (grams >= 8000 && grams <= 9000) {
    return "EMS = 163 , DHL = 148";
  }
  if (grams >= 9000 && grams <= 10000) {
    return "153";
  }
  if (grams >= 14000 && grams <= 15000) {
    return "EMS = ราคาตามระบบ, DHL = 213";
  }
}
function nopKornRate(grams) {
  if (grams < 100 || grams > 10000) {
    return null;
  }
  if (grams >= 100 && grams <= 500) {
    return "33";
  }
  if (grams >= 501 && grams <= 1000) {
    return " 2B = 48";
  }
  if (grams >= 1001 && grams <= 2000) {
    return "กล่อง C = 63 กล่อง D = 68 กล่อง E= 68";
  }
  if (grams >= 2001 && grams <= 3000) {
    return "กล่อง E-F = 73 กล่อง G = 78 หรือกล่องตัดแปลง 78-83";
  }
  if (grams >= 3001 && grams <= 4000) {
    return "กล่องกล่องตัดแปลง ใกล้กับกล่อง G  = 88 หรือกล่องใหญ่ = 93-98";
  }
  if (grams >= 4001 && grams <= 5000) {
    return "กล่องใหญ่ = 103-108";
  }
  if (grams >= 5001 && grams <= 6000) {
    return "กล่องใหญ่ = 113-118";
  }
  if (grams >= 6001 && grams <= 7000) {
    return "กล่องใหญ่ = 123-133";
  }
  if (grams >= 7001 && grams <= 8000) {
    return "กล่องใหญ่ = 138-143";
  }
  if (grams >= 8001 && grams <= 9000) {
    return "กล่องใหญ่ = 150-153";
  }
  if (grams >= 9001 && grams <= 10000) {
    return "กล่องใหญ่ = 188-198";
  }
  return null;
}
function chaTriRate(grams) {
  if (grams < 100 || grams > 10000) {
    return null;
  }
    if (grams >= 100 && grams <=500){
       return "33";
    }
     if (grams >= 501 && grams <=1000){
      return "48";
     }
      if (grams >= 1000 && grams <= 10000){
        return "153";
      }
      
}
function HuntingDogRate(grams) {
  if (grams < 100 || grams > 10000) {
    return null;
  }
  if (grams >= 2000 && grams <= 5000) {
    return "KEX : 126";
  }
  if (grams >= 5000 && grams <= 10000) {
    return "KEX : 146";
  }
  if (grams >= 10000 && grams <= 15000) {
    return "KEX : 153";
  }
}
function ExpressRate(grams) {
  if (grams < 100 || grams > 10000) {
    return null;
  }
  if (grams >= 2000 && grams <= 5000) {
      return "KEX : 83";
    }
}
function OpLinkRate(grams) {
  if (grams < 100 || grams > 10000) {
    return null;
  }
  if (grams >= 6000 && grams <= 9000) {
    return "KEX : 93";
  }
  if (grams >= 9000 && grams <= 11000) {
    return "KEX : 113";
  }
}
function KoyRate(grams) {
  if (grams < 100 || grams > 10000) {
    return null;
  }
  if (grams >= 1000 && grams <= 5000) {
    return "DHL ขนาด C+8 & C+15 = 63 // ขนาด G = 78";
  }
  if (grams >= 5000 && grams <= 10000) {
    return "DHL ขนาด G  : 78 // ขนาด H = 88";
  }
}
function NattawatPotha(grams){
if (grams < 100 || grams > 100000){
    return null;
}
  if (grams >= 1000 && grams <= 5000){
    return "คิดราคาทีท ดูเอาเอง";
  }
  if (grams >= 10000 && grams <= 12000) {
    return "KEX = 213";
  }
  if (grams >= 12000 && grams <= 13000){
    return "KEX = 243";
  }
  if (grams >= 13000 && grams <= 14000){
    return "KEX =243";
  }
  if (grams >=14000 && grams <= 15000){
    return "KEX = 243";
  }
  if (grams >= 15000 && grams <= 16000){
    return "KEX = 253";
  }
  if (grams >= 16000 && grams <= 17000){
    return "KEX = 263";
  }
  if (grams >= 17000 && grams <= 18000){
    return "KEX = 263";
  }
  if (grams >= 18000 && grams <= 19000){
    return "KEX = 273";
  }
  if (grams >= 19000 && grams <= 20000){
    return "KEX = 283";
  }
  if (grams >= 20000 && grams <= 21000){
    return "KEX = 293";
  }

}

function generalBestRate(grams) {
  if (grams < 100 || grams > 10000) {
    return null;
  }
  if (grams >= 100 && grams <= 1000) {
    return " ขนาด 110*5*5 = 78";
  }
  if (grams >= 1001 && grams <= 5000) {
    return "ขนาด 110*5*5 = 78  ///  ขนาด 120*10*10 = 83";
  }
  if (grams >= 5000 && grams <= 10000) {
    return "113";
  }
  if (grams >= 10000 && grams <= 15000) {
    return " ขนาด 150*15*15 = 143";
}
}
function parseWeight(rawValue) {
  if (rawValue === null || rawValue === undefined) {
    return null;
  }

  const raw = String(rawValue).trim().toLowerCase();
  if (!raw) {
    return null;
  }

  const unitMatch = raw.match(
    /^([0-9]+(?:\.[0-9]+)?)\s*(kg|g|kilogram|kilograms|gram|grams|กิโลกรัม|กรัม)$/,
  );
  if (unitMatch) {
    const num = parseFloat(unitMatch[1]);
    const unit = unitMatch[2];

    if (
      unit === "kg" ||
      unit === "kilogram" ||
      unit === "kilograms" ||
      unit === "กิโลกรัม"
    ) {
      return Number.isFinite(num) ? Math.round(num * 1000) : null;
    }

    if (
      unit === "g" ||
      unit === "gram" ||
      unit === "grams" ||
      unit === "กรัม"
    ) {
      return Number.isFinite(num) ? Math.round(num) : null;
    }
  }

  const num = parseFloat(raw);
  if (Number.isFinite(num)) {
    return raw.includes(".") ? Math.round(num * 1000) : Math.round(num);
  }

  return null;
}

function wrapNumeric(text) {
  return String(text).replace(/(\d+)/g, '<span class="numeric">$1</span>');
}

function formatPrice(price) {
  return wrapNumeric(`ราคา ${price} บาท`);
}

function addCustomer() {
  const nameInput = document.getElementById("newCustomerName");
  const customerName = nameInput.value.trim();
  const customerSelect = document.getElementById("customerSelect");
  const resultElement = document.getElementById("result");

  if (!customerName) {
    resultElement.textContent = "กรุณากรอกชื่อลูกค้าที่ต้องการเพิ่ม";
    return;
  }

  const option = document.createElement("option");
  option.value = customerName.toLowerCase().replace(/\s+/g, "_");
  option.textContent = customerName;
  customerSelect.appendChild(option);
  customerSelect.value = option.value;
  nameInput.value = "";
  resultElement.textContent = `เพิ่มลูกค้าใหม่ ${customerName} เรียบร้อยแล้ว`;
}

function calculatePrice() {
  const customerSelect = document.getElementById("customerSelect");
  const customerId = customerSelect.value;
  const customerName =
    customerSelect.options[customerSelect.selectedIndex].textContent;
  const inputValue = document.getElementById("inputValue").value;
  const grams = parseWeight(inputValue);
  const resultElement = document.getElementById("result");

  if (grams === null || grams <= 0) {
    resultElement.innerHTML =
      "<strong>กรุณากรอกข้อมูลให้ถูกต้อง</strong>กรอกน้ำหนักเป็น kg หรือ g เช่น 1kg หรือ 500g";
    resultElement.classList.add("visible");
    resultElement.classList.remove("hidden");
    return;
  }

  const price = priceForWeight(grams, customerId);
  if (price !== null) {
    resultElement.innerHTML = `<strong>${customerName}</strong>${formatPrice(price)}<div class="result-detail">น้ำหนักที่คำนวณ: <span class="numeric">${grams}</span> กรัม</div>`;
    resultElement.classList.add("visible");
    resultElement.classList.remove("hidden");
  } else {
    resultElement.innerHTML = `<strong>${customerName}</strong>ไม่พบราคาสำหรับน้ำหนัก ${grams} กรัม<div class="result-detail">รองรับน้ำหนักตั้งแต่ 100g ถึง 10kg</div>`;
    resultElement.classList.add("visible");
    resultElement.classList.remove("hidden");
  }
}

document
  .getElementById("calculateBtn")
  .addEventListener("click", calculatePrice);
document
  .getElementById("addCustomerBtn")
  .addEventListener("click", addCustomer);
document
  .getElementById("inputValue")
  .addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      calculatePrice();
    }
  });
