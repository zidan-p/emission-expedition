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
import { createFloodSensor } from "@/service/http/flood-sensor";
import { useState } from "react";






  // name: string;
  // location: [latitude: number, longitude: number];
  // radius: number; // in meters
  // waterLevel: number; // in meters
  // batteryLevel: number; // in percentage
  // lastUpdated: Date;

export interface AddFloodSensorFormProps {
  selectedPoint?: [number, number];
  onSuccess?: () => any;
}

export function AddFloodSensorForm(props: AddFloodSensorFormProps){


  const [radius, setRadius] = useState(0);
  const [name, setName] = useState("");


  async function handleOnSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    e.stopPropagation();
    
    try {
      await createFloodSensor({
        location: props.selectedPoint!,
        name,
        radius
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
          <FieldLabel htmlFor="fieldgroup-name">Nama Sensor</FieldLabel>
          <Input 
            id="fieldgroup-name" 
            placeholder="Sensor Suhat" 
            onChange={e => setName(e.target.value)} 
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="fieldgroup-name">Radius (meter)</FieldLabel>
          <Input
            id="fieldgroup-name"
            type="number"
            placeholder=""
            onChange={e => setRadius(Number(e.target.value))} 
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