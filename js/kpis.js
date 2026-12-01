export function calculerKpis(liste){
    const references = liste.length;
     const totalQuantity= liste.reduce((total,plant)=>{
    return total + plant.quantity;
    }, 0)

const totalValue=liste.reduce((total,plant)=>{
    return total + (plant.quantity*plant.price);
},0)
return{
    references,
    totalQuantity,
    totalValue
};
}