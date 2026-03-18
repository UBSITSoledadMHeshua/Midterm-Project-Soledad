import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Supplier } from '../../models/supplier.interface';
import { SupplierService } from '../../services/supplier.service';

@Component({
  selector: 'app-suppliers-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './suppliers-list.component.html',
  styleUrls: ['./suppliers-list.component.css']
})
export class SuppliersListComponent implements OnInit {
  
  suppliers: Supplier[] = [];
  filteredSuppliers: Supplier[] = [];
  searchTerm: string = '';
  loading: boolean = true;

  constructor(
    private supplierService: SupplierService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadSuppliers();
  }

loadSuppliers(): void {
  this.suppliers = this.supplierService.getSuppliers();
  this.filteredSuppliers = [...this.suppliers];
  this.loading = false;
}

  filterSuppliers(): void {
    if (!this.searchTerm) {
      this.filteredSuppliers = [...this.suppliers];
      return;
    }
    
    const term = this.searchTerm.toLowerCase();
    this.filteredSuppliers = this.suppliers.filter(s => 
      s.supplierName.toLowerCase().includes(term) ||
      s.contactPerson.toLowerCase().includes(term) ||
      s.location.toLowerCase().includes(term)
    );
  }

  viewSupplierDetails(id: number): void {
    this.router.navigate(['/suppliers', id]);
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filterSuppliers();
  }
}

