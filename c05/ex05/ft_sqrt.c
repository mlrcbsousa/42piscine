int	ft_sqrt(int nb)
{
	int	sqrt;

	if (nb <= 0)
		return (0);
	else if (nb == 1)
		return (1);
	sqrt = 1;
	while (sqrt < nb / sqrt)
		sqrt++;
	if (sqrt == nb / sqrt && nb % sqrt == 0)
		return (sqrt);
	else
		return (0);
}
