
'use client';

import * as React from 'react';
import { listings as initialListings } from '@/lib/data';
import type { Listing } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import PropertyForm from './_components/property-form';

export default function AdminPage() {
  const [listings, setListings] = React.useState<Listing[]>(initialListings);
  const [isFormOpen, setIsFormOpen] = React.useState(false);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = React.useState(false);
  const [selectedListing, setSelectedListing] = React.useState<Listing | null>(null);
  const [listingToDelete, setListingToDelete] = React.useState<Listing | null>(null);

  const handleCreate = () => {
    setSelectedListing(null);
    setIsFormOpen(true);
  };

  const handleEdit = (listing: Listing) => {
    setSelectedListing(listing);
    setIsFormOpen(true);
  };

  const handleDelete = (listing: Listing) => {
    setListingToDelete(listing);
    setIsDeleteAlertOpen(true);
  };

  const confirmDelete = () => {
    if (listingToDelete) {
      setListings(listings.filter((l) => l.id !== listingToDelete.id));
      setIsDeleteAlertOpen(false);
      setListingToDelete(null);
    }
  };

  const handleFormSubmit = (values: any) => {
    if (selectedListing) {
      // Update
      setListings(
        listings.map((l) =>
          l.id === selectedListing.id ? { ...l, ...values, id: l.id } : l
        )
      );
    } else {
      // Create
      const newListing: Listing = {
        ...values,
        id: (listings.length + 1).toString(),
        imageUrls: ['https://picsum.photos/seed/new/800/600'],
        imageHints: ['new property'],
        rating: 0,
        reviews: 0,
      };
      setListings([...listings, newListing]);
    }
    setIsFormOpen(false);
    setSelectedListing(null);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Properties</CardTitle>
              <CardDescription>
                Manage your property listings.
              </CardDescription>
            </div>
            <Button size="sm" className="gap-1" onClick={handleCreate}>
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Property
              </span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {listings.map((listing) => (
                <TableRow key={listing.id}>
                  <TableCell className="font-medium">{listing.name}</TableCell>
                  <TableCell>{listing.location}</TableCell>
                  <TableCell>
                    <Badge variant={listing.isVerified ? 'default' : 'secondary'}>
                      {listing.isVerified ? 'Verified' : 'Unverified'}
                    </Badge>
                  </TableCell>
                  <TableCell>₹{listing.price.toLocaleString()}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleEdit(listing)}>
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDelete(listing)}
                          className="text-destructive"
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Form Dialog */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>
              {selectedListing ? 'Edit Property' : 'Add New Property'}
            </DialogTitle>
            <DialogDescription>
              {selectedListing
                ? 'Make changes to your property here.'
                : 'Add a new property to your listings.'}
            </DialogDescription>
          </DialogHeader>
          <PropertyForm
            listing={selectedListing}
            onSubmit={handleFormSubmit}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              listing &quot;{listingToDelete?.name}&quot;.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
