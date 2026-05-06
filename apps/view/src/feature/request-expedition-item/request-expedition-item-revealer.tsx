import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useGetAllWarehouses } from "../get-all-warehouses/use-get-all-warehouses";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SelectLabel } from "@base-ui/react";
import { useRequestExpeditionItem } from "./use-request-expedition-item";
import { useState } from "react";






export interface RequestExpeditionRevealerProps {
  onSuccess?:() => any;
}

type a = {
  weight: number;
  dimension: number;
  originWarehouseId: number;
  destinationWarehouseId: number;
}

export function RequestExpeditionRevealer(props: RequestExpeditionRevealerProps){

  const {data, isPending, error} = useGetAllWarehouses();
  const {createWarehouseFn} = useRequestExpeditionItem();

  const [weight, setWeight] = useState(0);
  const [dimension, setDimension] = useState(0);
  const [originWarehouseId, setOriginWarehouseId] = useState<number | undefined>();
  const [destinationWarehouseId, setDestinationWarehouseId] = useState<number | undefined>();



  async function onSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(!destinationWarehouseId) {
      console.log("tolong ada destinationWarehouseId")
      return;
    }

    if(!originWarehouseId){
      console.log("tolong ada originWarehouseId")
      return;
    }

    try {

      await createWarehouseFn({
        destinationWarehouseId: destinationWarehouseId,
        originWarehouseId: originWarehouseId,
        dimension: dimension,
        weight: weight
      })
    } catch (error) {
      console.error(error);
    }
  }

  if(isPending) return (
    ""
  )

  if(error) return {

  }


  return (
  <Dialog >
    <DialogTrigger
      
    >
      <Button variant="default" size={"lg"}>
        Start
      </Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>
          Mulai Expedisi Item
        </DialogTitle>
        <DialogDescription>
          Memulai Expedisi item dengan memasukan data dibawah ini..
        </DialogDescription>
        <FieldGroup>
          <form onSubmit={onSubmit}>
            <Field>
              <FieldLabel htmlFor="weight">
                Berat (gram)
              </FieldLabel>
              <Input 
                value={weight}
                onChange={(e) => {setWeight(Number(e.target.value))}}
                id="weight" 
                placeholder="200" 
                type="number" 
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="dimension">
                Dimensi (m3)
              </FieldLabel>
              <Input 
                value={dimension}
                onChange={(e) => {setDimension(Number(e.target.value))}}
                id="dimension" 
                placeholder="200" 
                type="number" 
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="">
                Destinasi Awal
              </FieldLabel>
              <Select
                value={originWarehouseId ? originWarehouseId.toString() : ""} 
                onValueChange={(val) => {
                  // Kembalikan menjadi number saat disimpan ke state
                  setOriginWarehouseId(Number(val)); 
                }}
              >
                <SelectTrigger className="">
                  <SelectValue placeholder="Pilih Gudang awal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {data.map(d => (
                      <SelectItem key={d.id} value={d.id.toString()}>
                        {d.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor="">
                Destinasi Akhir
              </FieldLabel>
              <Select
                value={destinationWarehouseId ? destinationWarehouseId.toString() : ""} 
                onValueChange={(val) => {
                  // Kembalikan menjadi number saat disimpan ke state
                  setDestinationWarehouseId(Number(val)); 
                }}
              >
                <SelectTrigger className="">
                  <SelectValue placeholder="Pilih Gudang awal" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {data.map(d => (
                      <SelectItem key={d.id} value={d.id.toString()}>
                        {d.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field orientation="horizontal" className="mt-5">
              <Button type="submit">
                Mulai as
              </Button>
            </Field>
          </form>
        </FieldGroup>
      </DialogHeader>
    </DialogContent>
  </Dialog>
  )

}

