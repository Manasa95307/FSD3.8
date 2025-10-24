function RecipeCard({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients = [],
  dietaryTags = []
}) {

  const difficultyClass = `difficulty-${difficulty.toLowerCase()}`;

  return (
    <div className="recipe-card">
      <img 
        src={image} 
        alt={name} 
        className="recipe-image"
      />

      <h2>{name}</h2>
      <p className="time">{cookingTime} mins</p>
      <p className={difficultyClass}>{difficulty}</p>

      <p className="description">{description}</p>

      {/* Dietary Tags */}
      {dietaryTags.length > 0 && (
        <div className="tags">
          {dietaryTags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      )}

      {/* Ingredients */}
      {ingredients.length > 0 && (
        <p className="ingredients">
          <strong>Ingredients:</strong> {ingredients.join(", ")}
        </p>
      )}
    </div>
  );
}

export default RecipeCard;
