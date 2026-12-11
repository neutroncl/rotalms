import { Search } from 'lucide-react'
import { InputGroup, InputGroupInput, InputGroupAddon } from '../ui/input-group'
import { cn } from '@/lib/utils'

interface SearchInputProps {
    placeholderText: string
    value?: string
    onChange?: (value: string) => void
    className?: string
}

const SearchInput = ({
    placeholderText,
    value,
    onChange,
    className,
}: SearchInputProps) => {
    return (
        <InputGroup className={cn('bg-card p-6 flex w-[20rem]', className)}>
            <InputGroupInput
                id='inline-end-input'
                placeholder={placeholderText}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
            />
            <InputGroupAddon align='inline-end'>
                <Search />
            </InputGroupAddon>
        </InputGroup>
    )
}

export default SearchInput