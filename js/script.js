"use strict";

// Class Student
class Student {

    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (name.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // حماية الدرجة الأولى
    set grade1(value) {

        if (
            value === "" ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("درجة المادة الأولى يجب أن تكون من 0 إلى 100");
        }

        this.#grade1 = Number(value);
    }

    get grade1() {
        return this.#grade1;
    }

    // حماية الدرجة الثانية
    set grade2(value) {

        if (
            value === "" ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("درجة المادة الثانية يجب أن تكون من 0 إلى 100");
        }

        this.#grade2 = Number(value);
    }

    get grade2() {
        return this.#grade2;
    }

    // حماية الدرجة الثالثة
    set grade3(value) {

        if (
            value === "" ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("درجة المادة الثالثة يجب أن تكون من 0 إلى 100");
        }

        this.#grade3 = Number(value);
    }

    get grade3() {
        return this.#grade3;
    }

    // حماية نسبة الحضور
    set attendance(value) {

        if (
            value === "" ||
            !Number.isFinite(Number(value)) ||
            Number(value) < 0 ||
            Number(value) > 100
        ) {
            throw new Error("نسبة الحضور يجب أن تكون من 0 إلى 100");
        }

        this.#attendance = Number(value);
    }

    get attendance() {
        return this.#attendance;
    }

    // حساب متوسط الدرجات
    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}


// مصفوفة الطلاب
let studentsList = [];


// الإمساك بعناصر الصفحة
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsContainer = document.getElementById("studentsList");
const emptyMessage = document.getElementById("emptyMessage");
const reportBox = document.getElementById("reportBox");


// إضافة طالب جديد
addStudentBtn.onclick = function(event) {

    event.preventDefault();

    errorBox.textContent = "";

    try {

        // إنشاء كائن جديد من Student
        let student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        // إضافة الطالب للمصفوفة
        studentsList.push(student);

        // عرض الطلاب
        displayStudents();

        // تفريغ الخانات
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    }

    catch(error) {

        errorBox.textContent = error.message;

    }

};


// عرض الطلاب على الشاشة
function displayStudents() {

    studentsContainer.innerHTML = "";

    emptyMessage.style.display =
        studentsList.length === 0 ? "block" : "none";

    studentsList.forEach(function(student) {

        let card = document.createElement("div");

        card.className = "student-card";

        let name = document.createElement("h3");
        name.textContent = student.name;

        let first = document.createElement("p");
        first.textContent = "الدرجة الأولى: " + student.grade1;

        let second = document.createElement("p");
        second.textContent = "الدرجة الثانية: " + student.grade2;

        let third = document.createElement("p");
        third.textContent = "الدرجة الثالثة: " + student.grade3;

        let attendanceText = document.createElement("p");
        attendanceText.textContent =
            "نسبة الحضور: " + student.attendance + "%";

        let average = document.createElement("p");
        average.textContent =
            "متوسط الدرجات: " + student.average.toFixed(2);

        card.append(
            name,
            first,
            second,
            third,
            attendanceText,
            average
        );

        studentsContainer.appendChild(card);

    });

}


// تفعيل لجنة الرأفة
mercyBtn.onclick = function() {

    // Filter: استخراج الطلاب المتعثرين
    let strugglingStudents = studentsList.filter(function(student) {

        return student.average >= 40 &&
               student.average <= 49;

    });


    // Map: إضافة 5 درجات رأفة
    let updatedStudents = strugglingStudents.map(function(student) {

        return {
            name: student.name,
            newAverage: student.average + 5
        };

    });


    // Reduce: حساب مجموع المتوسطات الجديدة
    let total = updatedStudents.reduce(function(sum, student) {

        return sum + student.newAverage;

    }, 0);


    // حساب المتوسط العام مع منع القسمة على صفر
    let generalAverage = 0;

    if (updatedStudents.length > 0) {

        generalAverage = total / updatedStudents.length;

    }


    // عرض التقرير النهائي باستخدام Template Literals
    if (updatedStudents.length === 0) {

        reportBox.innerHTML = `
            <p>عدد الطلاب المتعثرين: 0</p>
            <p>لا يوجد طلاب متعثرون.</p>
            <p>المتوسط العام بعد الرأفة: لا يوجد.</p>
        `;

        return;
    }


    // تجهيز أسماء الطلاب
    let studentsNames = updatedStudents.map(function(student) {

        return `
            <li>
                ${student.name}
                - المتوسط بعد الرأفة:
                ${student.newAverage.toFixed(2)}
            </li>
        `;

    }).join("");


    // طباعة التقرير
    reportBox.innerHTML = `
        <p>عدد الطلاب المتعثرين: ${updatedStudents.length}</p>

        <p>أسماء الطلاب:</p>

        <ul>
            ${studentsNames}
        </ul>

        <p>
            المتوسط العام بعد الرأفة:
            ${generalAverage.toFixed(2)}
        </p>
    `;

};