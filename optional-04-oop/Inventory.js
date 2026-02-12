/**
 * TODO
 * Selesaikan kode pembuatan class Inventory dengan ketentuan:
 * - Memiliki properti `items` untuk menampung daftar item dalam bentuk array.
 * - Memiliki method `addItem` untuk menambahkan item ke properti `items`.
 * - Memiliki method `removeItem` untuk menghapus item berdasarkan `id`.
 * - Memiliki method `listItems` untuk mengembalikan string yang merupakan informasi detail barang (dipanggil dari fungs `item.displayDetails()`).
 */

import Item from './Item.js';


class Inventory {
  constructor() {
    this.items = new Map;
  }

  addItem(item) {
    if (this.items.has(item.id)) {
        throw new Error(`Item dengan id ${item.id} sudah ada dalam inventory.`);
        }
    this.items.set(item.id, item);
  }

  removeItem(id) {
    if (!this.items.delete(id)) {
        throw new Error(`Item dengan id ${id} tidak ditemukan dalam inventory.`);
    }
  }

  listItems() {
    if (this.items.size === 0) {
        return 'Tidak ada item dalam inventory.';
    }
    const details = [];
    for (const item of this.items.values()) {
        details.push(item.displayDetails());
    }
    return details.join('\n');
  }
}


// Jangan hapus kode di bawah ini!
export default Inventory;
