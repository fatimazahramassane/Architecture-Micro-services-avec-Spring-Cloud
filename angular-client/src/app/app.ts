import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
@Component({selector:'app-root',imports:[CommonModule],templateUrl:'./app.html',styleUrl:'./app.css'})
export class App {
 private http=inject(HttpClient);
 page=signal('Dashboard'); customers=signal<any[]>([]); products=signal<any[]>([]); bills=signal<any[]>([]); detail=signal<any>(null); error=signal(''); loading=signal(false);
 constructor(){this.load();}
 load(){this.error.set(''); this.http.get<any>('/CUSTOMER-SERVICE/api/customers').subscribe({next:r=>this.customers.set(r._embedded?.customers??[]),error:()=>this.error.set('Customer Service inaccessible')});this.http.get<any>('/INVENTORY-SERVICE/products').subscribe({next:r=>this.products.set(r._embedded?.products??[]),error:()=>this.error.set('Inventory Service inaccessible')});this.http.get<any>('/BILLING-SERVICE/bills').subscribe({next:r=>this.bills.set(r._embedded?.bills??[]),error:()=>this.error.set('Billing Service inaccessible')});}
 navigate(p:string){this.page.set(p);this.detail.set(null);this.load();}
 id(x:any){return x.id??x._links?.self?.href?.split('/').pop();}
 open(b:any){this.page.set('Factures');this.loading.set(true);this.error.set('');this.http.get<any>('/BILLING-SERVICE/api/bills/'+this.id(b)).subscribe({next:r=>{this.detail.set(r);this.loading.set(false)},error:()=>{this.error.set('Impossible de charger la facture');this.loading.set(false)}});}
}
