/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_putnbr_base.c                                   :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: msousa <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/13 14:41:35 by msousa            #+#    #+#             */
/*   Updated: 2021/01/13 16:38:48 by msousa           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include <unistd.h>

int	base_length(char *base)
{
	int	n;
	int	i;

	n = 0;
	while (base[n])
	{
		if (base[n] == '+' || base[n] == '-')
			return (0);
		i = n + 1;
		while (base[i])
		{
			if (base[i] == base[n])
				return (0);
			i++;
		}
		n++;
	}
	return (n);
}

void	put_base(long long nbr, char *base, int n)
{
	if (nbr >= n)
		put_base(nbr / n, base, n);
	write(1, &base[nbr % n], 1);
}

void	ft_putnbr_base(int nbr, char *base)
{
	int		n;
	long long	value;

	n = base_length(base);
	if (n < 2)
		return ;
	value = nbr;
	if (value < 0)
	{
		write(1, "-", 1);
		value = -value;
	}
	put_base(value, base, n);
}
