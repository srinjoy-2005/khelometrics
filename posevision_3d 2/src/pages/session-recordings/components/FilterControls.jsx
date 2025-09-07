import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FilterControls = ({ filters, onFiltersChange, onClearFilters }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFilterChange = (key, value) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const qualityOptions = [
    { value: '', label: 'All Quality' },
    { value: 'HD', label: 'HD Only' },
    { value: 'SD', label: 'SD Only' }
  ];

  const durationRanges = [
    { value: '', label: 'Any Duration' },
    { value: '0-30', label: '0-30 seconds' },
    { value: '30-60', label: '30-60 seconds' },
    { value: '60-300', label: '1-5 minutes' },
    { value: '300+', label: '5+ minutes' }
  ];

  const confidenceRanges = [
    { value: '', label: 'Any Confidence' },
    { value: '90+', label: '90%+ (Excellent)' },
    { value: '70-90', label: '70-90% (Good)' },
    { value: '50-70', label: '50-70% (Fair)' },
    { value: '0-50', label: 'Below 50% (Poor)' }
  ];

  const hasActiveFilters = Object.values(filters)?.some(value => value !== '');

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Search Bar */}
      <div className="flex items-center space-x-4 mb-4">
        <div className="flex-1 relative">
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
          />
          <Input
            type="text"
            placeholder="Search sessions by name or tags..."
            value={filters?.search}
            onChange={(e) => handleFilterChange('search', e?.target?.value)}
            className="pl-10"
          />
        </div>
        
        <Button
          variant="outline"
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          onClick={() => setIsExpanded(!isExpanded)}
        >
          Filters
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            iconName="X"
            onClick={onClearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            Clear
          </Button>
        )}
      </div>
      {/* Advanced Filters */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border">
          {/* Date Range */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Date Range</label>
            <div className="grid grid-cols-2 gap-2">
              <Input
                type="date"
                value={filters?.startDate}
                onChange={(e) => handleFilterChange('startDate', e?.target?.value)}
                className="text-sm"
              />
              <Input
                type="date"
                value={filters?.endDate}
                onChange={(e) => handleFilterChange('endDate', e?.target?.value)}
                className="text-sm"
              />
            </div>
          </div>

          {/* Duration Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Duration</label>
            <select
              value={filters?.duration}
              onChange={(e) => handleFilterChange('duration', e?.target?.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground"
            >
              {durationRanges?.map((range) => (
                <option key={range?.value} value={range?.value}>
                  {range?.label}
                </option>
              ))}
            </select>
          </div>

          {/* Quality Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Quality</label>
            <select
              value={filters?.quality}
              onChange={(e) => handleFilterChange('quality', e?.target?.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground"
            >
              {qualityOptions?.map((option) => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
          </div>

          {/* Confidence Filter */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Confidence</label>
            <select
              value={filters?.confidence}
              onChange={(e) => handleFilterChange('confidence', e?.target?.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground"
            >
              {confidenceRanges?.map((range) => (
                <option key={range?.value} value={range?.value}>
                  {range?.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {filters?.search && (
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
              Search: "{filters?.search}"
            </span>
          )}
          {filters?.duration && (
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
              Duration: {durationRanges?.find(r => r?.value === filters?.duration)?.label}
            </span>
          )}
          {filters?.quality && (
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
              Quality: {filters?.quality}
            </span>
          )}
          {filters?.confidence && (
            <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
              Confidence: {confidenceRanges?.find(r => r?.value === filters?.confidence)?.label}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterControls;