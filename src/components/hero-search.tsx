
'use client';

import * as React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Check,
  ChevronsUpDown,
  Search,
  IndianRupee,
  Building,
  Users,
  Wallet,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';
import { Label } from './ui/label';
import { Separator } from './ui/separator';

const locations = [
  { value: 'sitabuldi', label: 'Sitabuldi' },
  { value: 'dharampeth', label: 'Dharampeth' },
  { value: 'sadar', label: 'Sadar' },
  { value: 'ramdaspeth', label: 'Ramdaspeth' },
  { value: 'civil_lines', label: 'Civil Lines' },
];

export default function HeroSearch() {
  const [locationOpen, setLocationOpen] = React.useState(false);
  const [value, setValue] = React.useState('');
  const [budget, setBudget] = React.useState([10000]);
  const [types, setTypes] = React.useState({
    hostel: true,
    pg: false,
    mess: false,
  });

  const selectedTypes = Object.entries(types)
    .filter(([, checked]) => checked)
    .map(([key]) => key.charAt(0).toUpperCase() + key.slice(1));

  const typeDisplay =
    selectedTypes.length > 0 ? selectedTypes.join(', ') : 'Select type';

  return (
    <Card className="w-full max-w-4xl mx-auto bg-background/50 backdrop-blur-2xl border-white/20 p-2 rounded-2xl shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_auto_1fr_auto_1fr_auto_1fr_auto_auto] items-center gap-2">
        {/* Location Search */}
        <div className="relative w-full lg:col-span-1">
          <Popover open={locationOpen} onOpenChange={setLocationOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                role="combobox"
                aria-expanded={locationOpen}
                className="w-full justify-between bg-transparent hover:bg-white/10 h-14 text-base text-foreground rounded-lg pl-12"
              >
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <span className="text-left font-normal text-foreground">
                  {value
                    ? locations.find((location) => location.value === value)
                        ?.label
                    : 'Search by location...'}
                </span>
                <ChevronsUpDown className="ml-auto h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-[--radix-popover-trigger-width] p-0"
              align="start"
            >
              <Command>
                <CommandInput placeholder="Search location..." />
                <CommandList>
                  <CommandEmpty>No location found.</CommandEmpty>
                  <CommandGroup>
                    {locations.map((location) => (
                      <CommandItem
                        key={location.value}
                        value={location.value}
                        onSelect={(currentValue) => {
                          setValue(currentValue === value ? '' : currentValue);
                          setLocationOpen(false);
                        }}
                      >
                        <Check
                          className={cn(
                            'mr-2 h-4 w-4',
                            value === location.value
                              ? 'opacity-100'
                              : 'opacity-0'
                          )}
                        />
                        {location.label}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        <Separator
          orientation="vertical"
          className="h-6 hidden lg:block bg-white/20"
        />

        {/* Budget */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-start bg-transparent hover:bg-white/10 h-14 text-base text-foreground rounded-lg pl-4 pr-2"
            >
              <div className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Budget</p>
                  <p className="font-semibold text-foreground">
                    ₹{budget[0].toLocaleString()}/month
                  </p>
                </div>
              </div>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-4" align="center">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label htmlFor="budget" className="text-sm">
                  Max Budget
                </Label>
                <span className="text-sm font-semibold text-primary">
                  ₹{budget[0].toLocaleString()}
                </span>
              </div>
              <Slider
                id="budget"
                min={2000}
                max={20000}
                step={500}
                value={budget}
                onValueChange={setBudget}
              />
            </div>
          </PopoverContent>
        </Popover>

        <Separator
          orientation="vertical"
          className="h-6 hidden lg:block bg-white/20"
        />

        {/* Type Select */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-between bg-transparent hover:bg-white/10 h-14 text-base text-foreground rounded-lg pl-4 pr-2"
            >
              <div className="flex items-center gap-2">
                <Building className="h-5 w-5 text-muted-foreground" />
                <span className="font-semibold text-foreground truncate">
                  {typeDisplay}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[--radix-dropdown-menu-trigger-width]">
            <DropdownMenuLabel>Property Type</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={types.hostel}
              onCheckedChange={(checked) =>
                setTypes((prev) => ({ ...prev, hostel: !!checked }))
              }
              onSelect={(e) => e.preventDefault()}
            >
              Hostels
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={types.pg}
              onCheckedChange={(checked) =>
                setTypes((prev) => ({ ...prev, pg: !!checked }))
              }
               onSelect={(e) => e.preventDefault()}
            >
              PGs
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={types.mess}
              onCheckedChange={(checked) =>
                setTypes((prev) => ({ ...prev, mess: !!checked }))
              }
               onSelect={(e) => e.preventDefault()}
            >
              Mess
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Separator
          orientation="vertical"
          className="h-6 hidden lg:block bg-white/20"
        />

        {/* Gender Select */}
        <Select defaultValue="any">
          <SelectTrigger className="w-full h-14 bg-transparent hover:bg-white/10 border-0 text-foreground text-base rounded-lg pl-4">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <SelectValue />
            </div>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="male">Male</SelectItem>
            <SelectItem value="female">Female</SelectItem>
          </SelectContent>
        </Select>

        <div className="col-span-full md:col-span-2 lg:col-span-1">
          <Button
            size="lg"
            className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 rounded-xl"
            asChild
          >
            <Link href="/search">
              <Search className="h-5 w-5 text-primary-foreground" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
