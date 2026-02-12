import { useEffect, useState } from "react"
import React from 'react';
import {
  MDBCard,
  MDBCardImage,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBRow,
  MDBCol,
  MDBBtn
} from 'mdb-react-ui-kit';
function Electronics()
{
    const [data1,apidata]=useState([])
    useEffect(()=>{
    fetch("https://fakestoreapi.com/products/category/electronics").then((data)=>{
         console.log(data)
        data.json().then((result)=>{
             apidata(result)
             console.log(result)
        })
    })
    },[])

   return(
    <div>
      <MDBRow className='row-cols-1 row-cols-md-3 g-4' style={{padding:"20px"}}>
       {
          data1.map((item)=>
           <MDBCol>
             <MDBCard>
        <center>
         
          <MDBCardImage
            src={item.image}
            alt='...'
            position='top'
            style={{width:"100px", height:"100px",marginTop:"20px"}}
          />
        </center>
          <MDBCardBody>
            <MDBCardTitle>{item.title}</MDBCardTitle>
             <MDBCardTitle style={{color:"red"}}>{item.price*85} Rs</MDBCardTitle>
              <MDBCardTitle style={{color:"green"}}>{item.category}</MDBCardTitle>
            <MDBCardText>
             {item.description}
            </MDBCardText>
            <MDBBtn style={{width:"150px",height:"40px"}}>AddtoCart</MDBBtn>&nbsp;
             <MDBBtn style={{width:"150px",height:"40px"}}>Details</MDBBtn>
          </MDBCardBody>
        </MDBCard>
      </MDBCol>
     
          )
       }
     
     
    </MDBRow> 
    </div>
   )
}
export default Electronics