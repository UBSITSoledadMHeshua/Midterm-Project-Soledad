import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Supplier } from '../../models/supplier.interface';
import { SupplierService } from '../../services/supplier.service';

@Component({
  selector: 'app-supplier-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './supplier-details.component.html',  // ✅ Fixed: added .component
  styleUrls: ['./supplier-details.component.css']    // ✅ Fixed: added .component
})
export class SupplierDetailsComponent implements OnInit {
  
  supplier: Supplier | undefined;
  supplierId: number = 0;
  loading: boolean = true;
  productsInput: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private supplierService: SupplierService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.supplierId = +params['id'];
      this.loadSupplier();
    });
  }

 loadSupplier(): void {
  this.supplier = this.supplierService.getSupplierById(this.supplierId);
  if (this.supplier) {
    this.productsInput = this.supplier.productsSupplied.join(', ');
  }
  this.loading = false;
}

  saveChanges(): void {
    if (this.supplier) {
      if (this.productsInput) {
        this.supplier.productsSupplied = this.productsInput
          .split(',')
          .map(item => item.trim())
          .filter(item => item.length > 0);
      }
      this.supplierService.updateSupplier(this.supplier);
      alert('Supplier updated successfully!');
    }
  }

  goBack(): void {
    this.router.navigate(['/suppliers']);
  }
}