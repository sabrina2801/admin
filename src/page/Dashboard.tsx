import React from 'react'
import Diagramma from '../components/Diagramma'
import creme from '../image/div.MuiBox-root.png'
import { ArrowRight } from 'lucide-react'
import Sales from '../image/iconly-glass-chart.svg.png'
import Cost from '../image/iconly-glass-discount.svg fill.png'
import Button from '@mui/material/Button';
import Profit from '../image/div.MuiBox-root (1).png'
import img1 from '../image/ffcee678057310e0b1706f1d83c3e4363c12b829.png'
import img2 from '../image/45dfe24c43df4e11dc483d3223db926e6b0804ae.png'
import img3 from '../image/947cd8ed120e5fe4dc4f28a8424c316aaebf7d7d.png'
import img4 from '../image/fc29807a9883e5cdafb7a4a373b8b1a16f414b66.png'
import img5 from '../image/ca116cfd4e654d4eff4d60deee5e65e28b9ea656 (1).png'

const Dashboard = () => {
  return (
    <div className='dark:text-amber-50'>


    <h1 className='text-[22px] ml-[30px] mt-[15px] dark:text-white'><b>Dashboard</b></h1>

    <div className='flex mt-[40px] ml-[20px] gap-[10px]'>
            <div className='w-[60%]'>

              <div className='flex gap-[10px] ml-[10px]'>

                <div className='w-[300px] h-[110px] bg-[#ffedeb] rounded-2xl shadow'>
                  <img className='w-[48px] h-[48px] ml-[20px] mt-[30px]' src={Sales} alt="" />
                  
                </div>

                <div className='w-[300px] h-[110px] bg-[#fef5da] rounded-2xl shadow'>
                  <img className='w-[48px] h-[48px] ml-[20px] mt-[30px]' src={Cost} alt="" />
                  
                </div>

                <div className='w-[300px] h-[110px] bg-[#dffaf2] rounded-2xl shadow'>
                  <img className='w-[44px] h-[44px] ml-[20px] mt-[30px]' src={Profit} alt="" />
                  
                </div>





              </div>














							<div className='mt-[20px]'>
                <Diagramma  />
              </div>


						</div>


            <div className='w-[40%]'>

              <div className=' scrolbar-hide p-[30px] border-[1px] dark:text-white border-gray-100 rounded-[7px] max-h-[470px] overflow-auto'>
					<div className='flex justify-between items-center gap-[25px]'>
						<h3 className='text-[22px]'><b>Top selling products</b></h3>
						<div className='flex items-center gap-[5px]'>
							<h5 className='text-[18px] w-[700]'><b>See All</b></h5>
							<ArrowRight />
						</div>
					</div>

					<div className='mt-[30px] grid grid-cols-1 gap-[20px]'>
						<div className='flex justify-between items-center'>
              

							<div className='flex items-center gap-[20px]'>
								<img className='w-[50px] h-[50px]' src={creme} alt='pic' />
								<div>
									<h5 className='text-[17px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[16px]'>in Accessories</p>
								</div>
							</div>

							<div>
								<p className='text-[16px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[15px]'>in sales</p>
							</div>
						</div>


						<div className='flex justify-between items-center'>
						<div className='flex items-center gap-[20px]'>
								<img className='w-[50px] h-[50px]' src={creme} alt='pic' />
								<div>
									<h5 className='text-[17px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[16px]'>in Accessories</p>
								</div>
							</div>

							<div>
								<p className='text-[16px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[15px]'>in sales</p>
							</div>
						</div>

            
						<div className='flex justify-between items-center'>
						<div className='flex items-center gap-[20px]'>
								<img className='w-[50px] h-[50px]' src={creme} alt='pic' />
								<div>
									<h5 className='text-[17px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[16px]'>in Accessories</p>
								</div>
							</div>

							<div>
								<p className='text-[16px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[15px]'>in sales</p>
							</div>
						</div>


						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img className='w-[50px] h-[50px]' src={creme} alt='pic' />
								<div>
									<h5 className='text-[17px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[16px]'>in Accessories</p>
								</div>
							</div>

							<div>
								<p className='text-[16px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[15px]'>in sales</p>
							</div>
						</div>

						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img className='w-[50px] h-[50px]' src={creme} alt='pic' />
								<div>
									<h5 className='text-[18px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[17px]'>in Accessories</p>
								</div>
							</div>
							<div>
								<p className='text-[16px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[15px]'>in sales</p>
							</div>
						</div>


						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img className='w-[50px] h-[50px]' src={creme} alt='pic' />
								<div>
									<h5 className='text-[17px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[16px]'>in Accessories</p>
								</div>
							</div>

							<div>
								<p className='text-[16px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[15px]'>in sales</p>
							</div>
						</div>



						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img className='w-[50px] h-[50px]' src={creme} alt='pic' />
								<div>
									<h5 className='text-[17px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[16px]'>in Accessories</p>
								</div>
							</div>

							<div>
								<p className='text-[16px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[15px]'>in sales</p>
							</div>
						</div>


						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img className='w-[50px] h-[50px]' src={creme} alt='pic' />
								<div>
									<h5 className='text-[17px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[16px]'>in Accessories</p>
								</div>
							</div>

							<div>
								<p className='text-[16px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[15px]'>in sales</p>
							</div>
						</div>



						<div className='flex justify-between items-center'>
							<div className='flex items-center gap-[20px]'>
								<img className='w-[50px] h-[50px]' src={creme} alt='pic' />
								<div>
									<h5 className='text-[17px] w-[500] '>Healthcare Erbology</h5>
									<p className='text-[#6C737F] text-[16px]'>in Accessories</p>
								</div>
							</div>

							<div>
								<p className='text-[16px] text-[#10B981]'>13,153</p>
								<p className='text-[#6C737F] text-[15px]'>in sales</p>
							</div>
						</div>

					</div>
				</div>

            </div>


    </div>





    <div className='flex gap-[10px] mt-[30px] ml-[20px] mb-[20px]'>



      <div className='w-[580px] h-[450px] border  border-[#dddde0] rounded-2xl'>
		<h1 className='ml-[20px] mt-[20px] text-[20px]'><b>Recent Transactions</b></h1>

		<div className='text-[#5A607F] flex justify-around mt-[15px]'>
			<h1>Name</h1>
			<h1>Date</h1>
			<h1>Amount</h1>
			<h1>Status</h1>
		</div>
		<hr className='mt-[15px] w-[90%] ml-[5%] text-[#c4c5c6]'  />

         <div className='flex justify-around pt-[20px]'>
           <div className='Name leading-[45px] text-[17px] '>
			<h1 className='hover:text-gray-600'>Jagarnath S.</h1>
			<h1 className='hover:text-gray-600'>Anand G.</h1>
			<h1 className='hover:text-gray-600'>Kartik S.</h1>
			<h1 className='hover:text-gray-600'>Rakesh S.</h1>
			<h1 className='hover:text-gray-600'>Anup S.</h1>
			<h1 className='hover:text-gray-600'>Jimmy P.</h1>
		</div>


		<div className='Date leading-[45px] text-[17px]'>
			<h1 className='hover:text-gray-600'>24.05.2023</h1>
			<h1 className='hover:text-gray-600'>23.05.2023</h1>
			<h1 className='hover:text-gray-600'>23.05.2023</h1>
			<h1 className='hover:text-gray-600'>23.05.2023</h1>
			<h1 className='hover:text-gray-600'>23.05.2023</h1>
			<h1 className='hover:text-gray-600'>23.05.2023</h1>
		</div>

		<div className='Amount leading-[45px] text-[17px]'>
			<h1 className='hover:text-gray-600'>$124.97</h1>
			<h1 className='hover:text-gray-600'>$55.42</h1>
			<h1 className='hover:text-gray-600'>$89.90</h1>
			<h1 className='hover:text-gray-600'>$144.94</h1>
			<h1 className='hover:text-gray-600'>$70.52</h1>
			<h1 className='hover:text-gray-600'>$70.52</h1>

		</div>


		<div className='flex flex-col gap-[10px]'>
			 <Button sx={{width:'90px', height:'34px', color:'#06A561', backgroundColor:'#C4F8E2', border:'1px solid #C4F8E2'}} variant="outlined">Paid</Button>
			 <Button sx={{width:'90px', height:'34px', color:'#5A607F', backgroundColor:'#E6E9F4', border:'1px solid #E6E9F4'}} variant="outlined">Paid</Button>
			 <Button sx={{width:'90px', height:'34px', color:'#06A561', backgroundColor:'#C4F8E2', border:'1px solid #C4F8E2'}} variant="outlined">Paid</Button>
			 <Button sx={{width:'90px', height:'34px', color:'#5A607F', backgroundColor:'#E6E9F4', border:'1px solid #E6E9F4'}} variant="outlined">Paid</Button>
			 <Button sx={{width:'90px', height:'34px', color:'#06A561', backgroundColor:'#C4F8E2', border:'1px solid #C4F8E2'}} variant="outlined">Paid</Button>
			 <Button sx={{width:'90px', height:'34px', color:'#06A561', backgroundColor:'#C4F8E2', border:'1px solid #C4F8E2'}} variant="outlined">Paid</Button>
			 
			 
		</div>






</div>





        
      </div>



	  <div className='w-[580px] h-[450px] border shadow border-[#dddde0] rounded-2xl'>
		<h1 className='ml-[20px] mt-[20px] text-[20px]'><b>Top Products by Units Sold</b></h1>

		<div className='text-[#5A607F] flex justify-around mt-[15px]'>
			<h1>Name</h1>
			<h1 className='ml-[180px]'>Price</h1>
			<h1>Units</h1>
		</div>

		<hr className='mt-[15px] w-[90%] ml-[5%] text-[#c4c5c6]'  />


		<div className='flex justify-around'>


			
		<div className=''>
			<div className='flex gap-[8px] mt-[10px]'>
				<img className='w-[60px] h-[50px] rounded' src={img1} alt=""  />
				<h1 className='flex items-center'>Men Grey Hoodie</h1>
			</div>

			<div className='flex gap-[8px] mt-[8px]'>
				<img className='w-[60px] h-[50px] rounded' src={img2} alt=""  />
				<h1 className='flex items-center'>Women Striped T-Shirt</h1>
			</div>

			<div className='flex gap-[8px] mt-[8px]'>
				<img className='w-[60px] h-[50px] rounded' src={img3} alt=""  />
				<h1 className='flex items-center'>Wome White T-Shirt</h1>
			</div>


			<div className='flex gap-[8px] mt-[8px]'>
				<img className='w-[60px] h-[50px] rounded' src={img4} alt=""  />
				<h1 className='flex items-center'>Men White T-Shirt</h1>
			</div>

			<div className='flex gap-[8px] mt-[8px]'>
				<img className='w-[60px] h-[50px] rounded' src={img5} alt=""  />
				<h1 className='flex items-center'>Women Red T-Shirt</h1>
			</div>


	
		</div>



		
 


				
           <div className='Name leading-[58px] mt-[5px] text-[17px] '>
			<h1 className='hover:text-gray-600'>$49.90.</h1>
			<h1 className='hover:text-gray-600'>$34.90</h1>
			<h1 className='hover:text-gray-600'>$40.90</h1>
			<h1 className='hover:text-gray-600'>$49.90</h1>
			<h1 className='hover:text-gray-600'>$34.90</h1>
			
		</div>



				
           <div className='Name leading-[58px] mt-[8px] text-[17px] '>
			<h1 className='hover:text-gray-600'>204</h1>
			<h1 className='hover:text-gray-600'>155</h1>
			<h1 className='hover:text-gray-600'>120</h1>
			<h1 className='hover:text-gray-600'>204</h1>
			<h1 className='hover:text-gray-600'>155</h1>
			
		</div>


		</div>




	  </div>




      


      
    </div>









    </div>
  )
}

export default Dashboard