import './App.css';
import AutoComplete from './Components/AutoComplete';

type Recipe = {
  id: number;
  name: string;
};
const fetchRecipes = async (
  searchText: string,
  signal: AbortSignal
): Promise<Recipe[]> => {
  try {
    const res = await fetch(
      `https://dummyjson.com/recipes/search?q=${searchText}`,

      {
        signal,
      }
    );
    const data = (await res.json()) as { recipes: Recipe[] };
    return data.recipes;
  } catch (err) {
    throw err;
  }
};
function App() {
  return (
    <AutoComplete<Recipe>
      placeholder={'Search for Recipes'}
      dataKey={'name'}
      fetchRecords={fetchRecipes}
    />
  );
}

export default App;
