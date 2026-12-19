/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_convert_base.c                                  :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: msousa <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/18 00:58:45 by msousa            #+#    #+#             */
/*   Updated: 2021/01/18 05:08:53 by msousa           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include <stdlib.h>

int		ft_atoi_base(char *str, char *base);
int		sanitized_base(char *base);

int	digits_in(long long nbr, int n)
{
	int	length;

	length = 1;
	while (nbr >= n)
	{
		nbr /= n;
		length++;
	}
	return (length);
}

char	*ft_convert_base(char *nbr, char *base_from, char *base_to)
{
	long long	value;
	char	*result;
	int		n;
	int		size;
	int		sign;

	n = sanitized_base(base_to);
	if (sanitized_base(base_from) < 2 || n < 2)
		return (NULL);
	value = ft_atoi_base(nbr, base_from);
	sign = (value < 0);
	if (sign)
		value = -value;
	size = digits_in(value, n) + sign;
	result = (char *)malloc(size + 1);
	if (!result)
		return (NULL);
	result[size] = '\0';
	if (sign)
		result[0] = '-';
	while (size-- > sign)
	{
		result[size] = base_to[value % n];
		value /= n;
	}
	return (result);
}
