import RecipeCard from "./Components/RecipeCard";
import "./App.css";

function App() {
  const recipes = [
    {
      name: "Spaghetti Carbonara",
      cookingTime: 20,
      difficulty: "Easy",
      description: "Perfect creamy pasta dish with eggs and bacon",
      image: "https://www.inspiredtaste.net/wp-content/uploads/2019/03/Spaghetti-with-Meat-Sauce-Recipe-1-1200.jpg",
      dietaryTags: ["Vegetarian"],
      ingredients: ["Pasta", "Eggs", "Cheese"]
    },
    {
      name: "Quinoa Salad",
      cookingTime: 15,
      difficulty: "Medium",
      description: "Healthy and filling salad bowl",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToh7Wy84m-qoJZ56w6v_VDrEr7kNEjULfGGA&s",
      dietaryTags: ["Vegan", "Gluten-Free"]
    },
    {
      name: "Chocolate Cake",
      cookingTime: 60,
      difficulty: "Hard",
      description: "Rich and decadent dessert",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVfGB9-VHh1iKRt4k2QWiCdyjTtB4O3YsSOg&s",
      dietaryTags: ["Vegetarian"],
      ingredients: ["Flour", "Cocoa", "Sugar"]
    },
    {
      name: "Fruit Bowl",
      cookingTime: 5,
      difficulty: "Easy",
      description: "Simple, fresh fruit mix",
      image: "https://media.istockphoto.com/id/2223897655/photo/colorful-fresh-fruit-salad-in-white-bowl-with-spoon.jpg?s=612x612&w=0&k=20&c=e4ZA50SbcbkIjuhR-84qrpUhjhu7puP-fdS5DzIDGvc="
    }
  ];

  return (
    <div className="container">
      {recipes.map((recipe, index) => (
        <RecipeCard key={index} {...recipe} />
      ))}
    </div>
  );
}

export default App;
