const open1 = document.getElementById("cta_open1");
const open2 = document.getElementById("cta_open2");
const open3 = document.getElementById("cta_open3");

const dialog1 = document.getElementById("dialog1");
const dialog2 = document.getElementById("dialog2");
const dialog3 = document.getElementById("dialog3");

open1.addEventListener("click", () => dialog1.showModal());
open2.addEventListener("click", () => dialog2.showModal());
open3.addEventListener("click", () => dialog3.showModal());
