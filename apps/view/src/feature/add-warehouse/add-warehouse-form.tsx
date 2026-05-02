import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useState } from "react";
import { useAddWarehouse } from "./use-add-warehoise";



export interface AddWarehouseFormProps {
  selectedPoint?: [number, number];
  onSuccess?: () => any;
}

export function AddWarehouseForm(props: AddWarehouseFormProps){


  const {createWarehouseFn} = useAddWarehouse({});

  const [name, setName] = useState("");


  async function handleOnSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    e.stopPropagation();
    
    try {
      await createWarehouseFn({
        location: props.selectedPoint!,
        name,
      })
      props?.onSuccess?.();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <form onSubmit={handleOnSubmit}>
      <FieldGroup>
        <h1 className="text-lg text-center">
          Tambah Titik 
        </h1>
        <Field>
          <FieldLabel htmlFor="fieldgroup-name">Nama warehouse</FieldLabel>
          <Input 
            id="fieldgroup-name" 
            placeholder="warehouse sukarno hatta" 
            onChange={e => setName(e.target.value)} 
          />
        </Field>
        {!props.selectedPoint && (
          <Label className="text-destructive">
            Mohon Memilih Titik Sensor terlebih dahulu..
          </Label>
        )}
        {props.selectedPoint && (
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">Latitude</TableCell>
                <TableCell>{props.selectedPoint[0]}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">Longitude</TableCell>
                <TableCell>{props.selectedPoint[1]}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        )}
        <Field orientation="horizontal">
          <Button type="submit" className={"w-full"}>Submit</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}