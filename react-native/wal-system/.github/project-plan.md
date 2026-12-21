## Goal
This system is going to create a sample of store to manage part of inventory system

## Secanrio
Imagine there is a store that has a cooler let's call it backroom. Some products should be stocked temporary in the cooler when store needs these products, someone should take them and fill the store shelves.
Each produc has an id that shows the store location. for example 16-20-2.
16: shows the aisle location
20: shows the shelf or small refrigerator location in aisle 20
2: shows the exact shelf location in the small refrigerator

## Problem
sometimes there are many products in backroom but they are overstock which means store has enough item so they keep in backrrom for future. Sometimes store doesn't have enough products and someone needs to find this item and fill the store

## Requirements
1. The system should scan the bacrode.
2. Gather the scanned items as a list.
    2.1. The list should have ability to be sorted by barcods
    2.2. sort by scan datetime
    3.3. no sort 
3. The system should be able to mark each item as required and list them.