/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_print_memory.c                                  :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: msousa <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/11 02:10:00 by msousa            #+#    #+#             */
/*   Updated: 2021/01/12 01:34:39 by msousa           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include <unistd.h>

void	put_hex(unsigned long n, int digits)
{
	char	c;

	if (digits > 1)
		put_hex(n / 16, digits - 1);
	c = "0123456789abcdef"[n % 16];
	write(1, &c, 1);
}

void	print_bytes(unsigned char *p, unsigned int n)
{
	unsigned int	i;

	i = 0;
	while (i < 16)
	{
		if (i < n)
			put_hex(p[i], 2);
		else
			write(1, "  ", 2);
		if (i % 2 == 1)
			write(1, " ", 1);
		i++;
	}
}

void	print_chars(unsigned char *p, unsigned int n)
{
	unsigned int	i;

	i = 0;
	while (i < n)
	{
		if (p[i] >= 32 && p[i] <= 126)
			write(1, p + i, 1);
		else
			write(1, ".", 1);
		i++;
	}
}

void	*ft_print_memory(void *addr, unsigned int size)
{
	unsigned char	*p;
	unsigned int	n;

	p = (unsigned char *)addr;
	while (size > 0)
	{
		n = 16;
		if (size < 16)
			n = size;
		put_hex((unsigned long)p, 16);
		write(1, ": ", 2);
		print_bytes(p, n);
		print_chars(p, n);
		write(1, "\n", 1);
		p += n;
		size -= n;
	}
	return (addr);
}
