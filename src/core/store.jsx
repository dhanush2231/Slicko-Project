import React,{createContext,useContext,useState} from 'react';
import {seedProducts} from './model';
const Context=createContext();
export function Provider({children}){
 const [products,setProducts]=useState(seedProducts),[cart,setCart]=useState([]),[wishlist,setWishlist]=useState([]),[orders,setOrders]=useState([]),[user,setUser]=useState(null),[pin,setPin]=useState('560034'),[addresses,setAddresses]=useState([]),[toast,setToast]=useState(''),[sellerStatus,setSellerStatus]=useState('APPROVED'),[tickets,setTickets]=useState([]),[reviews,setReviews]=useState([]);
 const notify=text=>{setToast(text)};
 const add=p=>{if(!p.stock)return notify('Out of stock');setCart(c=>{const line=c.find(l=>l.sku===p.sku);return line?c.map(l=>l.sku===p.sku?{...l,quantity:Math.min(10,p.stock,l.quantity+1)}:l):[...c,{sku:p.sku,quantity:1}]});notify('Added to your bag')};
 const toggle=p=>setWishlist(w=>w.includes(p.sku)?w.filter(s=>s!==p.sku):[...w,p.sku]);
 const quantity=(sku,n)=>setCart(c=>n<=0?c.filter(l=>l.sku!==sku):c.map(l=>l.sku===sku?{...l,quantity:Math.min(10,products.find(p=>p.sku===sku)?.stock||0,n)}:l));
 return <Context.Provider value={{products,setProducts,cart,setCart,wishlist,setWishlist,orders,setOrders,user,setUser,pin,setPin,addresses,setAddresses,toast,notify,add,toggle,quantity,sellerStatus,setSellerStatus,tickets,setTickets,reviews,setReviews}}>{children}</Context.Provider>
}
export const useShop=()=>useContext(Context);
