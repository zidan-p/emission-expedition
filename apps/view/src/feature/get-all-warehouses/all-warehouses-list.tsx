import { useGetAllWarehouses } from "./use-get-all-warehouses";

import * as React from "react"
import { InboxIcon, PlusIcon} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"
import { Warehouse } from "@/entities/warehouse";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";

const people = [
  {
    username: "shadcn",
    avatar: "https://github.com/shadcn.png",
    email: "shadcn@vercel.com",
  },
  {
    username: "maxleiter",
    avatar: "https://github.com/maxleiter.png",
    email: "maxleiter@vercel.com",
  },
  {
    username: "evilrabbit",
    avatar: "https://github.com/evilrabbit.png",
    email: "evilrabbit@vercel.com",
  },
]









export interface AllWarehousesListsProps{
  onSeeWarehouse?: (warehouse: Warehouse) => any;
}



export function AllWarehousesLists(props: AllWarehousesListsProps){

  const { data: warehouses, isPending, error} = useGetAllWarehouses();

  if(isPending) return "loading..."
  if(error) return "error..."


  return (
    <>
    <ItemGroup className="w-full">
      {warehouses.map((warehouse, index) => (
        <Item key={warehouse.id} variant="outline">
          <ItemMedia>
            <InboxIcon />
          </ItemMedia>
          <ItemContent className="gap-1">
            <ItemTitle>{warehouse.name}</ItemTitle>
            <ItemDescription>{warehouse.location}</ItemDescription>
            <h2 className="text-center">
              Koordinat
            </h2>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Latitude</TableCell>
                  <TableCell>{warehouse.location[0]}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Longitude</TableCell>
                  <TableCell>{warehouse.location[1]}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </ItemContent>
          <ItemActions className="flex-col ">
            <Button 
              variant="outline" 
              className=""
              onClick={()=> {
                props?.onSeeWarehouse?.(warehouse);
              }}  
            >
              Lihat
            </Button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
      
    </>
  )
}
