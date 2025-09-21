// Data

const account1 = {
  owner: "Jonas Schmedtmann",
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    "2019-11-18T21:31:17.178Z",
    "2019-12-23T07:42:02.383Z",
    "2020-01-28T09:15:04.904Z",
    "2020-04-01T10:17:24.185Z",
    "2020-05-08T14:11:59.604Z",
    "2020-07-26T17:01:17.194Z",
    "2020-07-28T23:36:17.929Z",
    "2020-08-01T10:51:36.790Z",
  ],
  currency: "EUR",
  locale: "pt-PT", // de-DE
};

const account2 = {
  owner: "Jessica Davis",
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    "2019-11-01T13:15:33.035Z",
    "2019-11-30T09:48:16.867Z",
    "2019-12-25T06:04:23.907Z",
    "2020-01-25T14:18:46.235Z",
    "2020-02-05T16:33:06.386Z",
    "2020-04-10T14:43:26.374Z",
    "2020-06-25T18:49:59.371Z",
    "2020-07-26T12:01:20.894Z",
  ],
  currency: "USD",
  locale: "en-US",
};

const accounts = [account1, account2];
// Elements
const userInput = document.querySelector(".user_input");
const pinInput = document.querySelector(".pin_input");
const loginBtn = document.querySelector(".loginbtn");
const messageHi = document.querySelector(".message_hi");
const history = document.querySelector(".history");
const earn = document.querySelector(".earn");
const depositOrWith = document.querySelector(".deposit_or_with");
const earnNow = document.querySelector(".earn_now");
const historyEarn = document.querySelector(".history_earn");
const list = document.querySelector(".list");
const transferInput = document.querySelector(".transfer_input");
const transferAmountInput = document.querySelector(".transfer_amount_input");
const transferBtn = document.querySelector(".transferbtn");
const requestAmountInput = document.querySelector(".request_amount_input");
const requestBtn = document.querySelector(".requestbtn");
const closeUserInput = document.querySelector(".close_user_input");
const closePinInput = document.querySelector(".close_pin_input");
const closeBtn = document.querySelector(".closebtn");
const inn = document.querySelector(".in");
const out = document.querySelector(".out");
const interest = document.querySelector(".interest");
const sortBtn = document.querySelector(".sortBtn");
const counter = document.querySelector(".counter");
const section1 = document.querySelector(".section1");
const message2 = document.querySelector(".message2");
const message1 = document.querySelector(".message1");
const app = document.querySelector(".app");
// 1 Create Usernames
const createUsernames = (accounts) => {
  accounts.forEach((acc) => {
    acc.username = acc.owner
      .toLowerCase()
      .split(" ")
      .map((letter) => letter[0])
      .join("");
  });
};
createUsernames(accounts);
// 2 accurate balance
const balance = (acc) => {
  acc.balance = acc.movements.reduce((acc, cur) => acc + cur, 0);
  earn.innerHTML = formatNumber(acc.balance, acc.locale, acc.currency);
};
// 3 in and out and interest
const inOutInterest = (acc) => {
  const in2 = acc.movements
    .filter((mov) => mov > 0)
    .reduce((acc, cur) => acc + cur, 0);
  inn.innerHTML = formatNumber(in2, acc.locale, acc.currency);
  const out2 = acc.movements
    .filter((mov) => mov < 0)
    .reduce((acc, cur) => acc + cur, 0);
  out.innerHTML = formatNumber(out2, acc.locale, acc.currency);
  const interest2 = acc.movements
    .filter((mov) => mov > 0)
    .map((mov) => (mov * acc.interestRate) / 100)
    .filter((mov) => mov >= 1)
    .reduce((acc, cur) => acc + cur, 0);
  interest.innerHTML = formatNumber(interest2, acc.locale, acc.currency);
};
// 4 movements
const logOutTimer = () => {
  let time = 600;
  const tick = function () {
    const minute = String(Math.trunc(time / 60)).padStart(2, 0);
    const second = String(time % 60).padStart(2, 0);
    counter.textContent = `${minute}:${second}`;
    if (time === 0) {
      messageHi.innerHTML = `Log in to get started`;
      app.classList.add("opacity-0");
      clearInterval(timer);
    }
    time--;
  };
  tick();
  timer = setInterval(tick, 1000);
  return timer;
};
const formatNumber = (value, locale, currency) => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
  }).format(value);
};
const formatDate = (data) => {
  const calcData = (data1, data2) =>
    Math.round(Math.abs(data2 - data1) / (1000 * 60 * 60 * 24));
  const display = calcData(new Date(), data);
  if (display === 0) return "Today";
  if (display === 1) return "Yesterday";
  if (display <= 7) return `${display} days ago`;
  else {
    return Intl.DateTimeFormat(currentAccount.locale).format(data);
    // return `${`${data.getDate()}`.padStart(2, 0)}/${`${
    //   data.getMonth() + 1
    // }`.padStart(2, 0)}/${data.getFullYear()}`;
  }
};
const displayMovements = (acc, sort = false) => {
  section1.innerHTML = "";
  const movs = sort
    ? acc.movements.slice().sort((a, b) => a - b)
    : acc.movements;
  movs.forEach((mov, i) => {
    const now = new Date(acc.movementsDates[i]);
    const date = formatDate(now);
    const dpOr = mov > 0 ? "DEPOSIT" : "WITHDRAWAL";
    const color = mov > 0 ? `bg-green-400` : `bg-red-700`;
    const html = `<div class="list flex justify-between gap-8 border-b border-gray-200 px-8 py-5">
              <div class="sec1 flex gap-8">
                <p class="deposit_or_with ${color} rounded-2xl text-xs text-center text-white font-bold px-2 py-1">${
      i + 1
    } ${dpOr}</p>
                <p class="history_earn text-xs text-gray-600 font-bold">${date}</p>
              </div>
              <div class="sec2"><p class="earn_now">${formatNumber(
                mov,
                acc.locale,
                acc.currency
              )}</p></div>
            </div>`;
    section1.insertAdjacentHTML("afterbegin", html);
  });
};
const UiD = (acc) => {
  displayMovements(acc);
  balance(acc);
  inOutInterest(acc);
};
// 5 login
let currentAccount, timer;
loginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  currentAccount = accounts.find((acc) => acc.username === userInput.value);
  if (currentAccount?.pin === +pinInput.value) {
    messageHi.innerHTML = `Welcome, ${currentAccount.owner.split(" ")[0]}`;
    app.classList.remove("opacity-0");
    if (timer) clearInterval(timer);
    timer = logOutTimer();
    UiD(currentAccount);
    pinInput.blur();
    userInput.value = pinInput.value = "";
    const now = new Date();
    const options = {
      hour: "numeric",
      minute: "numeric",
      month: "numeric",
      day: "numeric",
      year: "numeric",
    };
    const date = new Intl.DateTimeFormat(currentAccount.locale, options).format(
      now
    );
    history.textContent = date;
    // const date = `${`${now.getDate()}`.padStart(2, 0)}/${`${
    //   now.getMonth() + 1
    // }`.padStart(2, 0)}/${now.getFullYear()}, ${`${now.getHours()}`.padStart(
    //   2,
    //   0
    // )}:${`${now.getMinutes()}`.padStart(2, 0)}`;
  } else {
    message1.classList.remove("opacity-0");
    setTimeout(() => {
      message1.classList.add("opacity-0");
    }, 1000);
  }
});
// 6 transfer
transferBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const amount = +transferAmountInput.value;
  const reciever = accounts.find((acc) => acc.username === transferInput.value);
  if (
    amount > 0 &&
    currentAccount?.balance >= amount &&
    currentAccount.username !== transferInput.value
  ) {
    setTimeout(() => {
      currentAccount.movements.push(-amount);
      reciever.movements.push(amount);
      currentAccount.movementsDates.push(new Date().toISOString());
      reciever.movementsDates.push(new Date().toISOString());
      clearInterval(timer);
      timer = logOutTimer();
      UiD(currentAccount);
    }, 2500);
    transferInput.value = transferAmountInput.value = "";
  } else {
    message2.classList.remove("opacity-0");
    setTimeout(() => {
      message2.classList.add("opacity-0");
    }, 1000);
  }
});
// 7 request
requestBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const amount = +requestAmountInput.value;
  if (
    amount > 0 &&
    currentAccount.movements.some((mov) => mov >= amount * 0.1)
  ) {
    setTimeout(() => {
      currentAccount.movements.push(amount);
      currentAccount.movementsDates.push(new Date().toISOString());
      clearInterval(timer);
      timer = logOutTimer();
      UiD(currentAccount);
    }, 2500);
    requestAmountInput.value = "";
  }
});
// 8 close
closeBtn.addEventListener("click", (e) => {
  e.preventDefault();
  const index = accounts.findIndex(
    (account) => closeUserInput.value === account.username
  );
  if (
    currentAccount.username === closeUserInput.value &&
    currentAccount?.pin === +closePinInput.value
  ) {
    accounts.splice(index, 1);
    app.classList.add("opacity-0");
    closeUserInput.value = closePinInput.value = "";
    messageHi.textContent = "Log in to get started";

  }
});
// 9 sort
let sorted = false;
sortBtn.addEventListener("click", (e) => {
  e.preventDefault();
  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
});

