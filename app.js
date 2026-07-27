const BASE_URL =
"https://latest.currency-api.pages.dev/v1/currencies";
  const dropdowns = document.querySelectorAll(".dropdown select");
  const btn = document.querySelector("form button");
  const fromCurr=document.querySelector(".from select");
  const toCurr=document.querySelector(".to select");
  const msg=document.querySelector(".msg");
//   for(code in countryList) {
//     console.log(code, countryList[code]);
  for(let select of dropdowns) {
    for(currCode in countryList) {
        let newOption =document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name==="from" && currCode==="USD") {
            newOption.selected="selected";
        }
         if(select.name==="to" && currCode==="INR") {
            newOption.selected="selected";
        }
        select.append(newOption);
    }

  

  select.addEventListener("change", (event)=> {
changeFlag(event.target);
  });
}

  const changeFlag =(element) => {
    currCode=element.value;
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
  };

  
  const updateExchangeRates = async() => {
      let amount = document.querySelector("form input");
    let amountVal=amount.value;
    if(amountVal ==="" || amountVal < 1) {
        amountVal=1;
        amount.value="1";
    }
    // console.log(fromCurr.value,toCurr.value);
    // const URL =`${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response= await fetch(URL);
    // console.log(response);
    let data = await response.json();

    // console.log(data);
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    // console.log(rate);
    
    let finalAmount= rate*amountVal;
    msg.innerText=`${amountVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
  }

btn.addEventListener("click",  (event) => {
    event.preventDefault();
    updateExchangeRates();

  });
  window.addEventListener("load", () => {
    updateExchangeRates();
  });