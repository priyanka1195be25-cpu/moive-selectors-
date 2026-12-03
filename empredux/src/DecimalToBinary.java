// // // // // import java.io.*;

// // // // // class FOS {
// // // // //     public static void main(String[] args) {
// // // // //         try {
// // // // //             FileOutputStream fos = new FileOutputStream("C:\\Users\\User\\Desktop\\example.txt");

// // // // //             fos.write('c');
// // // // //             fos.write(65);

// // // // //             String str = "hello from FOS.java";
// // // // //             fos.write(str.getBytes());

// // // // //             fos.close();
// // // // //         }
// // // // //         catch (ArithmeticException e) {
// // // // //             System.out.println(e);
// // // // //         }
// // // // //         catch (Exception e) {
// // // // //             System.out.println(e);
// // // // //         }
// // // // //     }
// // // // // }
// // // // import java.io.*;
// // // // import java.util.Arrays;

// // // // public class FIS {
// // // //     public static void main(String[] args) {

// // // //         try {
// // // //             FileInputStream fis = new FileInputStream("example.txt");

// // // //             byte[] arr = new byte[10];

// // // //             // int x = fis.read(arr);

// // // //             int x = fis.read(arr, 0, 3);

// // // //             System.out.println(Arrays.toString(arr));
// // // //             System.out.println("Bytes read : " + x);

// // // //             fis.close();

// // // //         }
// // // //         catch (FileNotFoundException e) {
// // // //             System.out.println("FILE NOT FOUND!!!");
// // // //         }
// // // //         catch (IOException e) {
// // // //             System.out.println(e);
// // // //         }
// // // //     }
// // // // }
// // // import java.io.*;

// // // public class FOS {
// // //     public static void main(String[] args) {
// // //         Student student = new Student(101, "Alice", "Computer Science");

// // //         try (ObjectOutputStream oos = new ObjectOutputStream(
// // //                 new FileOutputStream("student.ser"))) {
// // //             oos.writeObject(student);
// // //             System.out.println("Object serialized successfully.");
// // //         } catch (IOException e) {
// // //             System.out.println("Serialization error: " + e.getMessage());
// // //         }

// // //         try (ObjectInputStream ois = new ObjectInputStream(
// // //                 new FileInputStream("student.ser"))) {
// // //             Object obj = ois.readObject();
// // //             Student loadedStudent = (Student) obj;
// // //             System.out.println("Deserialized object: " + loadedStudent);
// // //         } catch (IOException | ClassNotFoundException e) {
// // //             System.out.println("Deserialization error: " + e.getMessage());
// // //         }
// // //     }
// // // }

// // // class Student implements Serializable {
// // //     private static final long serialVersionUID = 1L;

// // //     private int id;
// // //     private String name;
// // //     private String department;

// // //     public Student(int id, String name, String department) {
// // //         this.id = id;
// // //         this.name = name;
// // //         this.department = department;
// // //     }

// // //     @Override
// // //     public String toString() {
// // //         return "Student{id=" + id + ", name='" + name + "', department='" + department + "'}";
// // //     }
// // // }
// // import java.awt.DisplayMode;
// // import java.io.*;
// // import java.util.Scanner;

// // class Book implements Serializable {
// //     private static final long serialVersionUID = 1L;
// //     int bookId;
// //     String bookName;
// //     String author;
// //     double price;
// //     boolean isAvailable;

// //     public Book(int bookId, String bookName, String author, double price, boolean isAvailable) {
// //         this.bookId = bookId;
// //         this.bookName = bookName;
// //         this.author = author;
// //         this.price = price;
// //         this.isAvailable = isAvailable;
// //     }

// //     public void display() {
// //         System.out.println("Book ID: " + bookId);
// //         System.out.println("Book Name: " + bookName);
// //         System.out.println("Author: " + author);
// //         System.out.println("Price: " + price);
// //         System.out.println("Available: " + isAvailable);
// //     }
// // }

// // public class FOS {
// //     public static void main(String[] args) {
// //         Book b1 = new Book(101, "Java Programming", "John Doe", 499.99, true);

// //         try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("book.ser"))) {
// //             out.writeObject(b1);
// //             System.out.println("Book serialized successfully.");
// //         } catch (IOException e) {
// //             e.printStackTrace();
// //         }

// //         try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("book.ser"))) {
// //             Book b2 = (Book) in.readObject();
// //             System.out.println("Book deserialized successfully.");
// //             b2.display();
// //         } catch (IOException | ClassNotFoundException e) {
// //             e.printStackTrace();
// //         }
// //     }
// // }

// // public class PallindromeString{
// //     static boolean isPalindrome(String str) {
// //         // Remove non-alphanumeric characters and convert to lowercase
// //         str = str.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
        
// //         int left = 0;
// //         int right = str.length() - 1;
        
// //         while (left < right) {
// //             if (str.charAt(left) != str.charAt(right)) {
// //                 return false;
// //             }
// //             left++;
// //             right--;
// //         }
// //         return true;
// //     }

// //     public static void main(String[] args) {
// //         String[] testStrings = {"A man a plan a canal Panama", "race a car", "hello"};

// //         for (String s : testStrings) {
// //             System.out.println("\"" + s + "\" is a palindrome: " + isPalindrome(s));
// //         }
// //     }
// // }
// import java.util.Stack;
// public class PallindromeString {
//     static boolean isPalindrome(String str) {
//         Stack<Character> stack = new Stack<>();
//         int n=str.length();
//         for(int i=0;i<n;i++){
//             stack.push(str.charAt(i));
//         }
//         for(int i=n/2;i<str.length();i++){
//             if(stack.pop()!=str.charAt(i)){
//                 return false;
//             }
//         }
//         return true;
//     }
// }
// public class Main {
//     public static void main(String[] args) {
//         String[] testStrings = {"A man a plan a canal Panama", "race a car", "hello"};

//         for (String s : testStrings) {
//             System.out.println("\"" + s + "\" is a palindrome: " + PallindromeString.isPalindrome(s));
//         }
//     }
// }
import java.util.Scanner;
import java.util.Stack;
public class DecimalToBinary {
    static String decimalToBinary(int n) {
        Stack<Integer> stack = new Stack<>();
        while (n > 0) {
            stack.push(n % 2);
            n /= 2;
        }
        StringBuilder binary = new StringBuilder();
        while (!stack.isEmpty()) {
            binary.append(stack.pop());
        }
        return binary.toString();
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a decimal number: ");
        int n= sc.nextInt();
        String binary = decimalToBinary(n);
        System.out.println("Binary Equivalent: " + binary);
    }
}