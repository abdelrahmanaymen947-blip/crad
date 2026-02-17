let prodectformFileLg = document.getElementById("formFileLg");
let prodectName = document.getElementById("Name");
let prodectPhoneNumber = document.getElementById("PhoneNumber");
let prodectinputEmail3 = document.getElementById("inputEmail3");
let prodectinputAddress = document.getElementById("inputAddress");
let prodectfloatingSelect = document.getElementById("floatingSelect");
let prodectfloatingTextarea2 = document.getElementById("floatingTextarea2");

let prodectsearch = document.getElementById("searchprodect");

let bitupdat = document.getElementById("updat");
let bitadd = document.getElementById("add");

let reternindex = 0;
let prodectlist = [];

if (localStorage.getItem("prodectcont")) {
  prodectlist = JSON.parse(localStorage.getItem("prodectcont"));

  dasplydata();
}

let totalCount = Number(localStorage.getItem("totalCount")) || 0;
document.getElementById("index-T").innerText = totalCount;

function addprodect() {
  let prodect = {
    formFileLg: prodectformFileLg.files[0]
      ? `imge/${prodectformFileLg.files[0].name}`
      : "imge/c0ee1c5cf02cdf6c7fba5572f995cc25.jpg",
    Name: prodectName.value,
    PhoneNumber: prodectPhoneNumber.value,
    inputEmail3: prodectinputEmail3.value,
    inputAddress: prodectinputAddress.value,
    floatingSelect: prodectfloatingSelect.value,
    floatingTextarea2: prodectfloatingTextarea2.value,
  };

  prodectlist.push(prodect);

  localStorage.setItem("prodectcont", JSON.stringify(prodectlist));

  totalCount++;
  localStorage.setItem("totalCount", JSON.stringify(totalCount));

  document.getElementById("index-T").innerText = totalCount;

  dasplydata();

  console.log(prodect);

  clearprodect();
}

function clearprodect() {
  prodectformFileLg.value = null;
  prodectName.value = null;
  prodectPhoneNumber.value = null;
  prodectinputEmail3.value = null;
  prodectinputAddress.value = null;
  prodectfloatingSelect.value = null;
  prodectfloatingTextarea2.value = null;
}

function dasplydata() {
  let cartone = "";
  for (let i = 0; i < prodectlist.length; i++) {
    cartone += `
       <div class="col-lg-6 py-3">
                  <div class="card my-cardd">
                    <div class="d-flex">
                      <div class="imgcard">
                        <img  src="${prodectlist[i].formFileLg}" //
                        class="card-img-top"  alt="${prodectlist[i].name}" 
                        />
                      </div>
                      <div>
                        <h3 class="card-text">${prodectlist[i].Name}</h3>
                        <p class="card-text">
                          <span class="Phoneico"
                            ><i class="fa-solid fa-phone"></i></span
                          >${prodectlist[i].PhoneNumber}
                        </p>
                      </div>
                    </div>
                    <div class="card-body">
                      <span class="card-title"></span>

                      <p class="card-text">
                        <span class="emailico"
                          ><i class="fa-solid fa-envelope"></i> </span
                        >${prodectlist[i].inputEmail3}
                      </p>
                      <p class="card-text">
                        <span class="adresico"
                          ><i class="fa-solid fa-location-dot"></i> </span
                        >${prodectlist[i].inputAddress}
                      </p>
                      <p class="card-text mycheckbox">
                        ${prodectlist[i].floatingSelect}
                      </p>
                      <p class="card-text mycheck d-none">
                        <span><i class="fa-solid fa-heart-pulse"></i></span
                        >Emergency
                      </p>

                      <div class="d-flex justify-content-between py-4">
                        <div>
                          <button type="button" class="btn btn-light my-bph">
                            <span><i class="fa-solid fa-phone"></i></span>
                          </button>

                          <button type="button" class="btn btn-light my-ben">
                            <span><i class="fa-solid fa-envelope"></i> </span>
                          </button>
                        </div>

                        <div class="d-flex justify-content-end align-items-end">
                          <button type="button"  onclic="" class="btn btn-light my-bts">
                            <span><i class="fa-regular fa-star"></i> </span>
                          </button>

                          <button type="button" onclic=""  class="btn btn-light my-bth">
                            <span><i class="fa-regular fa-heart"></i> </span>
                          </button>

                          <button
                            type="button"
                            onclick="setupdat(${i})"
                            class="btn btn-light my-btnn"
                          >
                            <span><i class="fa-solid fa-pen"></i> </span>
                          </button>
                          <button
                            type="button"
                            onclick="deletcard(${i})"
                            class="btn btn-light my-btn"
                          >
                            <span><i class="fa-solid fa-trash"></i> </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
     `;
  }

  document.getElementById("datacard").innerHTML = cartone;
}

function deletcard(index) {
  prodectlist.splice(index, 1);

  totalCount--;
  document.getElementById("index-T").innerText = totalCount;
  localStorage.setItem("totalCount", JSON.stringify(totalCount));

  localStorage.setItem("prodectcont", JSON.stringify(prodectlist));

  dasplydata();
}

function search() {
  var serch = searchprodect.value;

  let cartone = "";

  for (let i = 0; i < prodectlist.length; i++) {
    if (prodectlist[i].Name.toLowerCase().includes(serch.toLowerCase())) {
      cartone += `
      <div class="col-lg-6 py-3">
                  <div class="card my-cardd">
                    <div class="d-flex">
                      <div class="imgcard">
                        <img  src="${prodectlist[i].formFileLg}" //
                        class="card-img-top"  alt="${prodectlist[i].name}" 
                        />
                      </div>
                      <div>
                        <h3 class="card-text">${prodectlist[i].Name}</h3>
                        <p class="card-text">
                          <span class="Phoneico"
                            ><i class="fa-solid fa-phone"></i></span
                          >${prodectlist[i].PhoneNumber}
                        </p>
                      </div>
                    </div>
                    <div class="card-body">
                      <span class="card-title"></span>

                      <p class="card-text">
                        <span class="emailico"
                          ><i class="fa-solid fa-envelope"></i> </span
                        >${prodectlist[i].inputEmail3}
                      </p>
                      <p class="card-text">
                        <span class="adresico"
                          ><i class="fa-solid fa-location-dot"></i> </span
                        >${prodectlist[i].inputAddress}
                      </p>
                      <p class="card-text mycheckbox">
                        ${prodectlist[i].floatingSelect}
                      </p>
                      <p class="card-text mycheck d-none">
                        <span><i class="fa-solid fa-heart-pulse"></i></span
                        >Emergency
                      </p>

                      <div class="d-flex justify-content-between py-4">
                        <div>
                          <button type="button" class="btn btn-light my-bph">
                            <span><i class="fa-solid fa-phone"></i></span>
                          </button>

                          <button type="button" class="btn btn-light my-ben">
                            <span><i class="fa-solid fa-envelope"></i> </span>
                          </button>
                        </div>

                        <div class="d-flex justify-content-end align-items-end">
                          <button type="button" class="btn btn-light my-bts">
                            <span><i class="fa-regular fa-star"></i> </span>
                          </button>

                          <button type="button" class="btn btn-light my-bth">
                            <span><i class="fa-regular fa-heart"></i> </span>
                          </button>

                          <button
                            type="button"
                            onclick="setupdat(${i})"
                            class="btn btn-light my-btnn"
                          >
                            <span><i class="fa-solid fa-pen"></i> </span>
                          </button>
                          <button
                            type="button"
                            onclick="deletcard(${i})"
                            class="btn btn-light my-btn"
                          >
                            <span><i class="fa-solid fa-trash"></i> </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
     `;
    }

    document.getElementById("datacard").innerHTML = cartone;
  }
}

function setupdat(index) {
  reternindex = index;
  prodectName.value = prodectlist[index].Name;
  prodectPhoneNumber.value = prodectlist[index].PhoneNumber;
  prodectinputEmail3.value = prodectlist[index].inputEmail3;
  prodectinputAddress.value = prodectlist[index].addprodect;
  prodectfloatingSelect.value = prodectlist[index].floatingSelect;
  prodectfloatingTextarea2.value = prodectlist[index].floatingTextarea2;

  bitadd.classList.add("d-none");
  bitupdat.classList.remove("d-none");
}

function UpDatprodect() {
  let prodect = {
    formFileLg: prodectformFileLg.files[0]
      ? `imge/${prodectformFileLg.files[0].name}`
      : "imge/Screenshot 2025-12-02 210718.png",
    Name: prodectName.value,
    PhoneNumber: prodectPhoneNumber.value,
    inputEmail3: prodectinputEmail3.value,
    inputAddress: prodectinputAddress.value,
    floatingSelect: prodectfloatingSelect.value,
    floatingTextarea2: prodectfloatingTextarea2.value,
  };

  prodectlist.splice(reternindex, 1, prodect);
  localStorage.setItem("prodectcont", JSON.stringify(prodectlist));

  dasplydata();

  bitadd.classList.remove("d-none");
  bitupdat.classList.add("d-none");

  clearprodect();
}
