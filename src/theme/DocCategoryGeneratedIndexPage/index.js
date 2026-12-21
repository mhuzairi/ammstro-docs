import React from 'react';
import CategoryIndex from '@theme-original/DocCategoryGeneratedIndexPage';

export default function DocCategoryGeneratedIndexPage({categoryGeneratedIndex, ...props}) {
  return <CategoryIndex {...props} categoryGeneratedIndex={{...categoryGeneratedIndex, navigation: {}}} />;
}
