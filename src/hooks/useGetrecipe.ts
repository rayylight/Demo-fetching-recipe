import { useQuery } from "@tanstack/react-query"
import axiosInstace from "./axiosInstance"
import type{ RecipeResponse } from "../constant/recipeType"


export const useGetrecipe = ()=>{
   const {data, status }= useQuery<RecipeResponse>({
        queryKey:["recipe"],
        queryFn: async () =>{
            const response =await axiosInstace.get("/recipes")
            console.log("responses",data)
            return  response.data
            
        } 
        
        
    })

    return{
        recipes: data?.recipes || [],
        total : data?.total || 0,
        skip: data?.skip || 0,
        limit : data?.limit || 0,
        status,
        
        
    }
    
}

