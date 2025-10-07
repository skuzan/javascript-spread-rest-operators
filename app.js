// ? Soru -1 Verilen dizileri spread operatörü kullanarak birleştirin
//-------------------------------------------------------------------

// const colors = ["red", "blue"];
// const moreColors = ["green", "yellow", "purple"];

// const allColors = [...colors, ...moreColors];

// console.log(allColors);

// ? Soru -2 Orijinal diziyi spread ile kopyalayın ve yeni öğeler ekleyin
//-------------------------------------------------------------------

// const originalNumbers = [1, 2, 3];

// const copiedNumbers = [...originalNumbers];
// const extendedNumbers = [...originalNumbers, 4, 5];

// console.log(originalNumbers);
// console.log(copiedNumbers);
// console.log(extendedNumbers);
// console.log(originalNumbers === copiedNumbers);

// ? Soru -3 Verilen string'i harflerine ayırın
//-------------------------------------------------------------------

// const word = "JavaScript";

// const letters = [...word];

// console.log(letters);

// ? Soru -4 Spread operatörü kullanarak dizi içindeki en büyük ve en küçük sayıları bulun
//-------------------------------------------------------------------

// const scores = [85, 92, 78, 96, 88, 73, 90];

// const highestScore = Math.max(...scores);
// const lowestScore = Math.min(...scores);

// console.log(`Highest: ${highestScore}, Lowest: ${lowestScore}`);

// ? Soru -5 Verilen nesneyi spread ile kopyalayın ve yeni özellik ekleyin
//-------------------------------------------------------------------

// const student = {
//   name: "Alice",
//   age: 20,
//   major: "Computer Science",
// };

// const graduatedStudent = { ...student, graduated: true };

// console.log(graduatedStudent);

// ? Soru -6 Tüm parametreleri toplayan fonksiyon yazın
//-------------------------------------------------------------------

// function addAll(...numbers) {
//   return numbers.reduce((acc, num) => acc + num, 0);
// }

// console.log(addAll(1, 2, 3, 4));
// console.log(addAll(5, 10));
// console.log(addAll());

// ? Soru -7 İlk parametre mesaj, geri kalanı isimler olsun
//-------------------------------------------------------------------

// function greetPeople(...message) {
//   const [first, second, ...others] = message;
//   console.log(`${first} ${second},${others}`);
// }

// greetPeople("Hello", "Alice", "Bob", "Charlie");

// greetPeople("Hi", "John");

// ? Soru -8 Verilen diziden ilk iki elemanı ve kalanları ayırın
//-------------------------------------------------------------------

// const fruits = ["apple", "banana", "orange", "grape", "kiwi"];

// const [firstFruit, secondFruit, ...remainingFruits] = fruits;

// console.log(firstFruit);
// console.log(secondFruit);
// console.log(remainingFruits);

// ? Soru -9 Kullanıcı nesnesinden id ve name çıkarın, kalanını otherData'da toplayın
//-------------------------------------------------------------------

// const user = {
//   id: 1,
//   name: "John Doe",
//   email: "john@example.com",
//   phone: "123-456-7890",
//   address: "123 Main St",
// };

// const { id, name, ...otherData } = user;

// console.log(id);
// console.log(name);
// console.log(otherData);

// ? Soru -10 Fonksiyon parametresinde destructuring kullanın
//-------------------------------------------------------------------

// function displayProduct({ name, price, ...features }) {
//   return `Product : ${name} - $${price}, Features: ${JSON.stringify(features)}`;
// }

// const phone = {
//   name: "iPhone",
//   price: 999,
//   color: "black",
//   storage: "128GB",
//   camera: "12MP",
// };

// console.log(displayProduct(phone));

// ? Soru -11 Bu fonksiyonu tamamlayın
//-------------------------------------------------------------------

// function arrayOperations(operation, ...numbers) {
//   switch (operation) {
//     case "sum":
//       return numbers.reduce((acc, num) => acc + num, 0);
//       break;

//     case "average":
//       const result = numbers.reduce((acc, num) => acc + num, 0);
//       return result / numbers.length;
//       break;
//     case "max":
//       return Math.max(...numbers);
//       break;
//     case "min":
//       return Math.min(...numbers);
//       break;

//     default:
//       return `Lütfen uygun bir parametre giriniz. (sum, average, max, min `;
//       break;
//   }
// }

// console.log(arrayOperations("sum", 1, 2, 3, 4, 5));
// console.log(arrayOperations("average", 10, 20, 30));
// console.log(arrayOperations("max", 5, 15, 3, 9));
// console.log(arrayOperations("min", 5, 15, 3, 9));
// console.log(arrayOperations("hi", 5, 15, 3, 9));

// ? Soru -12 İki diziyi birleştirip belirli koşula uyan elemanları döndüren fonksiyon
//-------------------------------------------------------------------

// function mergeAndFilter(condition, array1, array2) {
//   return [...array1, ...array2].filter(condition);
// }

// const numbers1 = [1, 2, 3, 4];
// const numbers2 = [5, 6, 7, 8];
// const isEven = (num) => num % 2 === 0;

// console.log(mergeAndFilter(isEven, numbers1, numbers2));

// ? Soru -13 Öğrenci not sistemi - spread ve rest kullanarak
//-------------------------------------------------------------------

// function StudentGradeSystem() {
//   let students = [];

//   return {
//     // Yeni öğrenci ekle (rest parameters kullanın)
//     addStudent: function (name, ...grades) {
//       const sum = grades.reduce((acc, num) => acc + num, 0);
//       const average = sum / grades.length;
//       students.push({
//         name,
//         grades,
//         average: average.toFixed(2),
//       });
//       console.log(`${name}'nin notları eklendi ve ortalaması hesaplandı.`);
//       console.log("---------------------");
//     },

//     // Tüm öğrencileri getir (spread kullanarak kopyala)
//     getAllStudents: function () {
//       console.log("-----------------------------");
//       console.log("Öğrenci Listesi :");

//       return [...students];
//     },

//     // Belirli bir öğrencinin bilgilerini getir
//     getStudent: function (name) {
//       const student = students.find(
//         (item) => item.name.toLowerCase() === name.toLowerCase()
//       );

//       if (student) {
//         console.log(`${name} için Arama Sonuçları :`);
//         console.log({
//           name: student.name,
//           grades: student.grades,
//           average: student.average,
//         });
//       } else {
//         console.log(`${name} için Arama Sonuçları :`);
//         console.log("Öğrenci Bulunamadı. Lütfen ismi kontrol ediniz.");
//       }
//     },
//   };
// }

// const gradeSystem = StudentGradeSystem();
// gradeSystem.addStudent("Alice", 85, 90, 88);
// gradeSystem.addStudent("Bob", 78, 82, 80);
// gradeSystem.getStudent("Bob");
// console.log(gradeSystem.getAllStudents());

// ? Soru -14 Alışveriş sepeti sistemi
//-------------------------------------------------------------------

function ShoppingCart() {
  let items = [];

  return {
    // Ürün ekle (rest parameters ile birden fazla ürün)
    addItems: function (...newItems) {
      items = [...items, ...newItems];
    },

    // Belirli özellikleri olan ürünleri getir (destructuring kullanın)
    getItemsByProperty: function (property, value) {
      return items.filter((item) => item[property] === value);
    },

    // Toplam fiyat hesapla (spread kullanın)
    getTotalPrice: function () {
      // const copiedItems = [...items];
      // let totalPrise = 0;
      // copiedItems.forEach((item) => (totalPrise += item.price * item.quantity));
      // return totalPrise;

      const copiedItems = [...items];
      const totalPrice = copiedItems.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );

      return totalPrice;
    },
  };
}

// Test
const cart = ShoppingCart();
cart.addItems(
  { name: "apple", price: 1.5, quantity: 3, category: "fruit" },
  { name: "bread", price: 2.0, quantity: 1, category: "bakery" },
  { name: "banana", price: 0.8, quantity: 5, category: "fruit" }
);

console.log(cart.getTotalPrice()); // 10.5
console.log(cart.getItemsByProperty("category", "fruit"));
