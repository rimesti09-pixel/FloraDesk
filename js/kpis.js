export function calculerKpis(liste){
    const references = liste.length;
     const totalQuantity= liste.reduce((total,plant)=>{
    return total + plant.quantity;
    }, 0)

const totalValue=liste.reduce((total,plant)=>{
    return total + (plant.quantity*plant.price);
},0)
const lowStock= liste.filter((plant)=>{
    return plant.quantity <= 5;
  }).length
return{
    references,
    totalQuantity,
    totalValue,
    lowStock
};
}