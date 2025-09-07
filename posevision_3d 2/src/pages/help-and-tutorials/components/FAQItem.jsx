import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQItem = ({ faq }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        className="w-full px-6 py-4 text-left bg-card hover:bg-muted transition-colors duration-200 flex items-center justify-between"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={faq?.icon} size={16} color="var(--color-primary)" />
          </div>
          <h3 className="font-medium text-foreground">{faq?.question}</h3>
        </div>
        <Icon
          name="ChevronDown"
          size={20}
          className={`text-muted-foreground transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isExpanded && (
        <div className="px-6 py-4 bg-background border-t border-border">
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <div dangerouslySetInnerHTML={{ __html: faq?.answer }} />
          </div>
          
          {faq?.relatedLinks && faq?.relatedLinks?.length > 0 && (
            <div className="mt-4 pt-4 border-t border-border">
              <h4 className="text-sm font-medium text-foreground mb-2">Related Resources:</h4>
              <div className="flex flex-wrap gap-2">
                {faq?.relatedLinks?.map((link, index) => (
                  <button
                    key={index}
                    className="text-xs text-primary hover:text-primary/80 underline"
                  >
                    {link?.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FAQItem;