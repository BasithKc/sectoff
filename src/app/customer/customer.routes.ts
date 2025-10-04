import { Routes } from "@angular/router";
import { Home } from "./home/home";
import { ProductView } from "./product-view/product-view";
import { AllProduct } from "./all-product/all-product";
import { About } from "./about/about";

export const customerRoute: Routes = [
    { path: '', component: Home },
    { path: 'product', component: ProductView },
    { path: 'products', component: AllProduct },
    { path: 'about', component: About },
];