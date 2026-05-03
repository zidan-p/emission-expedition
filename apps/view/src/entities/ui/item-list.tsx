import { DotIcon } from "lucide-react";
import { Item } from "../item";
import {
  ItemActions,
  Item as ItemCard,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Button } from "@base-ui/react";


const music = [
  {
    title: "Midnight City Lights",
    artist: "Neon Dreams",
    album: "Electric Nights",
    duration: "3:45",
  },
  {
    title: "Coffee Shop Conversations",
    artist: "The Morning Brew",
    album: "Urban Stories",
    duration: "4:05",
  },
  {
    title: "Digital Rain",
    artist: "Cyber Symphony",
    album: "Binary Beats",
    duration: "3:30",
  },
]






export interface ItemListProps {
  items: Item[];
}

export function ItemList(props: ItemListProps){

  return (
    <>
    {props.items.map(item => (
      <div className="flex w-full max-w-md flex-col gap-6">
        <ItemGroup className="gap-4">
          {music.map((song) => (
          <ItemCard key={item.id} variant="outline">
            <ItemMedia>
              <DotIcon />
            </ItemMedia>
            <ItemContent className="gap-1">
              <ItemTitle>{item.name}</ItemTitle>
              <ItemDescription>{item.trackingNumber}</ItemDescription>
              <ItemDescription>{item.weight} Gram</ItemDescription>
            </ItemContent>
          </ItemCard>
          ))}
        </ItemGroup>
      </div>
    ))}
    </>
  )
}



