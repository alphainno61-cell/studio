
'use client';

import Header, { type HeaderData } from '@/components/layout/Header';
import TopBar, { type TopBarData } from '@/components/layout/TopBar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface HeaderPreviewProps {
    topBarData: TopBarData;
    headerData: HeaderData;
}

export function HeaderPreview({ topBarData, headerData }: HeaderPreviewProps) {
    return (
        <Card className="mb-8">
            <CardHeader>
                <CardTitle>Live Preview</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg overflow-hidden">
                    <TopBar previewData={topBarData} />
                    <Header previewData={headerData} />
                </div>
            </CardContent>
        </Card>
    );
}
