#include "ft.h"

void	put_hex(int digits, long nbr)
{
	if (digits > 1)
		put_hex(digits - 1, nbr / 16);
	ft_putchar(HEX[nbr % 16]);
}
