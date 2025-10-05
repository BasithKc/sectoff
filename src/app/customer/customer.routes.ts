import { Routes } from "@angular/router";
import { Home } from "./home/home";
import { ProductView } from "./product-view/product-view";
import { AllProduct } from "./all-product/all-product";
import { About } from "./about/about";
import { Contact } from "./contact/contact";
import { Cart } from "./cart/cart";
import { Checkout } from "./checkout/checkout";
import { Profile } from "./profile/profile";

export const customerRoute: Routes = [
    { path: '', component: Home },
    { path: 'product', component: ProductView },
    { path: 'products', component: AllProduct },
    { path: 'about', component: About },
    { path: 'contact', component: Contact },
    { path: 'cart', component: Cart },
    { path: 'checkout', component: Checkout },
    { path: 'profile', component: Profile }
];