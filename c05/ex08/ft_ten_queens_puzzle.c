/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   ft_ten_queens_puzzle.c                             :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: msousa <mlrcbsousa@gmail.com>              +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2021/01/14 19:21:12 by msousa            #+#    #+#             */
/*   Updated: 2021/01/15 04:33:59 by msousa           ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

#include <unistd.h>

int	safe(int *rows, int col, int row)
{
	int	c;
	int	d;

	c = 0;
	while (c < col)
	{
		d = rows[c] - row;
		if (d < 0)
			d = -d;
		if (rows[c] == row || d == col - c)
			return (0);
		c++;
	}
	return (1);
}

void	print_solution(int *rows)
{
	char	line[11];
	int		c;

	c = 0;
	while (c < 10)
	{
		line[c] = rows[c] + '0';
		c++;
	}
	line[10] = '\n';
	write(1, line, 11);
}

void	solve(int *rows, int col, int *count)
{
	int	row;

	if (col == 10)
	{
		print_solution(rows);
		(*count)++;
		return ;
	}
	row = 0;
	while (row < 10)
	{
		if (safe(rows, col, row))
		{
			rows[col] = row;
			solve(rows, col + 1, count);
		}
		row++;
	}
}

int	ft_ten_queens_puzzle(void)
{
	int	rows[10];
	int	count;

	count = 0;
	solve(rows, 0, &count);
	return (count);
}
