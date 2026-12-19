/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_convert_base2.c                                 :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: msousa <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/18 01:20:35 by msousa            #+#    #+#             */
/*   Updated: 2021/01/19 17:27:07 by msousa           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

int	is_space(char c)
{
	return (c == ' ' || (c >= '\t' && c <= '\r'));
}

int	base_length(char *base)
{
	int	n;
	int	i;

	n = 0;
	while (base[n])
	{
		if (base[n] == '+' || base[n] == '-' || is_space(base[n]))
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

int	index_in(char c, char *base)
{
	int	i;

	i = 0;
	while (base[i])
	{
		if (base[i] == c)
			return (i);
		i++;
	}
	return (-1);
}

int	ft_atoi_base(char *str, char *base)
{
	int		n;
	int		sign;
	long long	number;

	n = base_length(base);
	if (n < 2)
		return (0);
	while (is_space(*str))
		str++;
	sign = 1;
	while (*str == '-' || *str == '+')
		if (*str++ == '-')
			sign = -sign;
	number = 0;
	while (index_in(*str, base) >= 0)
	{
		number = number * n + index_in(*str++, base);
		if (number > 2147483648LL)
			number = 2147483648LL;
	}
	return ((int)(sign * number));
}

int	sanitized_base(char *base)
{
	return (base_length(base));
}
