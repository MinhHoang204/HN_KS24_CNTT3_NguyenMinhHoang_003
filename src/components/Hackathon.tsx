import React, {useState} from 'react'
import "./hackathon.scss"
import { Space } from 'antd';

interface Product {
    id: number;
    name: string;
    price: number;
    isStock: boolean;
}

export default function Hackathon() {
    const getInitial = useState<Product[]>([
        {id: 1, name: "Laptop Dell SPS 13", price: 29990000, isStock: true},
        {id: 2, name: "Chuột Logictiech MX Master 35", price: 2490000, isStock: false},
        {id: 3, name: "Bàn phím Keychron K6", price: 2190000, isStock: true}
    ]);
    
    const columers =[
       
    ]
  return (
    <div className="product-manager-container">
      <div className="header">
        <img src="https://cdn-icons-png.flaticon.com/512/679/679821.png"/>
        <h1>Quản lí sản phẩm</h1>
      </div>

      <div className="form-section">
        <h2>Thêm sản phẩm mới</h2>
      </div>
      <Space></Space>

      <div className="table-section">
        <h2>Danh sách sản phẩm</h2>
      </div>
    </div>
  )
}
