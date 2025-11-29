// This is a one-time script we'll run to upload our
// sample-products.js data into our Firestore database.

import { doc, writeBatch } from "firebase/firestore"; 
// We assume you have db exported from a firebase.js file in this same /lib folder
import { db } from "./firebase"; 
import { sampleProducts } from "./sample-products"; // Import our new data

export async function seedDatabase() {
  console.log("Starting database seed...");
  
  // Create a "batch" to write all documents at once, which is more efficient
  const batch = writeBatch(db);
  
  sampleProducts.forEach((product) => {
    // Create a reference to a new document in the "products" collection
    // We use the product's 'id' as the document ID
    const docRef = doc(db, "products", product.id);
    
    // Add the product data to the batch
    batch.set(docRef, product);
  });
  
  // Commit the batch
  try {
    await batch.commit();
    console.log("Database seeded successfully with " + sampleProducts.length + " products!");
    alert("Database seeded successfully! You can now remove the 'seedDatabase' call from main.jsx.");
  } catch (error) {
    console.error("Error seeding database: ", error);
    alert("Error seeding database. Check the console.");
  }
}

