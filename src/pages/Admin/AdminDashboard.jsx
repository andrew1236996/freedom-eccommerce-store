import Chart from 'react-apexcharts'
import { useGetUsersQuery } from '../../redux/api/usersApiSlice'
import {
  useGetTotalOrdersQuery,
  useGetTotalSalesByDateQuery,
  useGetTotalSalesQuery
} from "../../redux/api/orderApiSlice"

import { useState, useEffect } from "react"
import AdminMenu from './AdminMenu'
import OrderList from './OrderList'
import Loader from '../../component/Loader'

const AdminDashboard = () => {
  const { data: sales, isLoading } = useGetTotalSalesQuery()
  const { data: customers, isLoading: loading } = useGetUsersQuery()
  const { data: orders, isLoading: loadingTwo } = useGetTotalOrdersQuery()
  const { data: salesDetail } = useGetTotalSalesByDateQuery()

  const [state, setState] = useState({
    options: {
      chart: {
        type: "line",
      },
      tooltip: {
        theme: "dark"
      },
      colors: ["#00E396"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth"
      },
      title: {
        text: 'Sales trends',
        align: 'left'
      },
      grid: {
        borderColor: "black"
      },
      markers: {
        size: 1,
      },
      xaxis: {
        categories: [],
        title: {
          text: "Date"
        },
      },
      yaxis: {
        title: {
          text: "sales"
        },
        min: 0,
      },
      legend: {
        position: "top",
        horizontalAlign: 'right',
        floating: true,
        offsetY: -25,
        offsetX: -5,
      },
    },
    series: [
      { name: "sales", data: [] }
    ]
  })

  useEffect(() => {
    if (salesDetail) {
      const formattedSalesDate = salesDetail.map((item) => ({
        x: item._id,
        y: item.totalSales
      }))

      setState((prevState) => ({
        ...prevState,
        options: {
          ...prevState.options,
          xaxis: {
            categories: formattedSalesDate.map((item) => item.x)
          }
        },
        series: [
          { name: "Sales", data: formattedSalesDate.map((item) => item.y) }
        ]
      }))
    }
  }, [salesDetail])

  return (
    <div>
      <AdminMenu />

      <section className='xl:ml-[4rem] md:ml-[0rem]'>
        <div className='w-[80%] flex justify-around flex-wrap'>
          {/* Sales card */}
          <div className='rounded-lg bg-black p-5 w-[20rem] mt-5'>
            <div className='font-bold rounded-full w-[3rem] bg-pink-500 text-center p-3'>$</div>
            <p className='mt-5 text-white'>Sales</p>
            <h1 className='text-xl font-bold text-white'>
              {isLoading ? <Loader/> : `$${sales?.totalSales?.toFixed(2)}`}
            </h1>
          </div>

          {/* Customers card */}
          <div className='rounded-lg bg-black p-5 w-[20rem] mt-5'>
            <div className='font-bold rounded-full w-[3rem] bg-pink-500 text-center p-3'>$</div>
            <p className='mt-5 text-white'>Customers</p>
            <h1 className='text-xl font-bold text-white'>
              {loading ? <Loader/> : customers?.length}
            </h1>
          </div>

          {/* Orders card */}
          <div className='rounded-lg bg-black p-5 w-[20rem] mt-5'>
            <div className='font-bold rounded-full w-[3rem] bg-pink-500 text-center p-3'>$</div>
            <p className='mt-5 text-white'>All orders</p>
            <h1 className='text-xl font-bold text-white'>
              {loadingTwo ? <Loader/> : orders?.totalOrders}
            </h1>
          </div>
        </div>

        {/* Sales Chart */}
        <div className='ml-[10rem] mt-[4rem]'>
          <Chart options={state.options} series={state.series} type="bar" width='70%'/>
        </div>
      </section>

      <div className='mt-[4rem]'>
     <OrderList/>
      </div>
    </div>
  )
}

export default AdminDashboard
