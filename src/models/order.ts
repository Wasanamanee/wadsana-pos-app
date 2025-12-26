import { Product } from './product'

export interface OrderItem {
  product: Product
  qty: number
}

export class Order {
  items: OrderItem[] = []

  add(product: Product) {
    const existing = this.items.find(
      item => item.product.id === product.id
    )

    if (existing) {
      existing.qty += 1
    } else {
      this.items.push({ product, qty: 1 })
    }
  }

//เพิ่มจำนวนทีละ 1
increase(productID: number) {
  const item = this.items.find(
    item => item.product.id === productID
  )
  if (!item) return

  item.qty += 1
}
 
  //ลดจำนวนที่ละ 1 
decrease(productID: number) {
  const item = this.items.find(
    item => item.product.id === productID
  )
  if (!item) return
  
  if (item.qty > 1) {
    item.qty -= 1
  }else {
    //ถ้าเหลือ 1 แล้วกดลด -> ลบ item ออก
    this.removeItem(productID)
  }
}

//ลบ item นั้นออกเลย
removeItem(productID: number) {
  this.items = this.items.filter(
    item => item.product.id !== productID
  )
}

// ล้างทั้ง order (ปุ่มแดง)
clear() {
  this.items = []
}

//total
  get total() {
    return this.items.reduce(
      (sum, item) => sum + item.product.price * item.qty,
      0
    )
  }
}