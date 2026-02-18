import ItemList from "./ItemList";

function CombinedComponent() {
    const items =[
    {id: 1, name: "Apple"},
    {id: 2, name: "Banana"},
    {id: 3, name: "Cherry"}
]; 

return (
  <>
  <h2>Fruits</h2>
  <ItemList />
  <p> Total: {items.length} items</p>
  </>
);


}
export default CombinedComponent;