import { Injectable } from '@angular/core';
import { Supplier } from '../models/supplier.interface';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {
  
  private suppliers: Supplier[] = [
    {
      id: 1,
      supplierName: 'TechPro Solutions',
      location: 'San Francisco, CA',
      email: 'contact@techpro.com',
      contactPerson: 'John Smith',
      phone: '+1 (415) 555-0123',
      productsSupplied: ['Laptops', 'Monitors', 'Keyboards'],
      taxId: '12-3456789',
      paymentTerms: 'Net 30',
      rating: 4.5,
      since: new Date('2018-05-15'),
      website: 'www.techpro.com',
      isActive: true
    },
    {
      id: 2,
      supplierName: 'Global Electronics',
      location: 'Austin, TX',
      email: 'sales@globalelec.com',
      contactPerson: 'Sarah Johnson',
      phone: '+1 (512) 555-0456',
      productsSupplied: ['Circuit Boards', 'Cables', 'Power Supplies'],
      taxId: '23-4567890',
      paymentTerms: 'Net 45',
      rating: 4.2,
      since: new Date('2019-08-22'),
      website: 'www.globalelec.com',
      isActive: true
    },
    {
      id: 3,
      supplierName: 'Office Essentials Co',
      location: 'Chicago, IL',
      email: 'orders@officeessentials.com',
      contactPerson: 'Michael Chen',
      phone: '+1 (312) 555-0789',
      productsSupplied: ['Desks', 'Chairs', 'Stationery'],
      taxId: '34-5678901',
      paymentTerms: 'Net 15',
      rating: 4.8,
      since: new Date('2017-11-03'),
      website: 'www.officeessentials.com',
      isActive: true
    },
    {
      id: 4,
      supplierName: 'Industrial Parts Ltd',
      location: 'Detroit, MI',
      email: 'info@industrialparts.com',
      contactPerson: 'Robert Brown',
      phone: '+1 (313) 555-0321',
      productsSupplied: ['Motors', 'Bearings', 'Tools'],
      taxId: '45-6789012',
      paymentTerms: 'Net 60',
      rating: 3.9,
      since: new Date('2020-02-18'),
      website: 'www.industrialparts.com',
      isActive: true
    },
    {
      id: 5,
      supplierName: 'Digital Systems Inc',
      location: 'Seattle, WA',
      email: 'support@digitalsys.com',
      contactPerson: 'Emily Wilson',
      phone: '+1 (206) 555-0654',
      productsSupplied: ['Software', 'Servers', 'Cloud Services'],
      taxId: '56-7890123',
      paymentTerms: 'Net 30',
      rating: 4.7,
      since: new Date('2016-09-30'),
      website: 'www.digitalsys.com',
      isActive: true
    },
    {
      id: 6,
      supplierName: 'Packaging Solutions',
      location: 'Atlanta, GA',
      email: 'sales@packagingsol.com',
      contactPerson: 'David Garcia',
      phone: '+1 (404) 555-0987',
      productsSupplied: ['Boxes', 'Labels', 'Wrapping Materials'],
      taxId: '67-8901234',
      paymentTerms: 'Net 15',
      rating: 4.0,
      since: new Date('2021-04-12'),
      website: 'www.packagingsol.com',
      isActive: true
    },
    {
      id: 7,
      supplierName: 'Medical Supplies Co',
      location: 'Boston, MA',
      email: 'orders@medicalsupplies.com',
      contactPerson: 'Lisa Martinez',
      phone: '+1 (617) 555-0765',
      productsSupplied: ['Gloves', 'Masks', 'Medical Equipment'],
      taxId: '78-9012345',
      paymentTerms: 'Net 45',
      rating: 4.9,
      since: new Date('2015-12-05'),
      website: 'www.medicalsupplies.com',
      isActive: true
    },
    {
      id: 8,
      supplierName: 'Construction Materials',
      location: 'Denver, CO',
      email: 'info@conmat.com',
      contactPerson: 'James Taylor',
      phone: '+1 (303) 555-0432',
      productsSupplied: ['Cement', 'Steel', 'Lumber'],
      taxId: '89-0123456',
      paymentTerms: 'Net 60',
      rating: 3.8,
      since: new Date('2018-07-27'),
      website: 'www.conmat.com',
      isActive: false
    },
    {
      id: 9,
      supplierName: 'Food Distributors LLC',
      location: 'Miami, FL',
      email: 'contact@fooddist.com',
      contactPerson: 'Maria Rodriguez',
      phone: '+1 (305) 555-0210',
      productsSupplied: ['Produce', 'Dairy', 'Packaged Foods'],
      taxId: '90-1234567',
      paymentTerms: 'Net 7',
      rating: 4.3,
      since: new Date('2019-10-19'),
      website: 'www.fooddist.com',
      isActive: true
    },
    {
      id: 10,
      supplierName: 'Auto Parts Warehouse',
      location: 'Los Angeles, CA',
      email: 'parts@autowarehouse.com',
      contactPerson: 'Kevin Lee',
      phone: '+1 (213) 555-0890',
      productsSupplied: ['Engine Parts', 'Brakes', 'Tires'],
      taxId: '01-2345678',
      paymentTerms: 'Net 30',
      rating: 4.1,
      since: new Date('2017-03-08'),
      website: 'www.autowarehouse.com',
      isActive: true
    }
  ];

  // Get all suppliers
  getSuppliers(): Supplier[] {
    return this.suppliers;
  }

  // Get supplier by ID
  getSupplierById(id: number): Supplier | undefined {
    return this.suppliers.find(supplier => supplier.id === id);
  }

  // Update supplier
  updateSupplier(updatedSupplier: Supplier): void {
    const index = this.suppliers.findIndex(s => s.id === updatedSupplier.id);
    if (index !== -1) {
      this.suppliers[index] = { ...updatedSupplier };
      console.log(`Supplier ${updatedSupplier.id} updated successfully`);
    }
  }
}